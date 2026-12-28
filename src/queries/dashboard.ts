"use server";

import { db } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";

export const getAdminDashboardData = async () => {
  const user = await currentUser();

  if (!user) throw new Error("Unauthenticated.");
  if (user.privateMetadata.role !== "ADMIN") {
    throw new Error("Unauthorized Access: Admin Privileges Required for Entry.");
  }

  const [
    storeCount,
    pendingStoreCount,
    productCount,
    userCount,
    orderCount,
    paidOrders,
    pendingStores,
    recentOrders,
  ] = await Promise.all([
    db.store.count(),
    db.store.count({ where: { status: "PENDING" } }),
    db.product.count(),
    db.user.count(),
    db.order.count(),
    db.order.findMany({
      where: { paymentStatus: "Paid" },
      select: { total: true },
    }),
    db.store.findMany({
      where: { status: "PENDING" },
      orderBy: { createdAt: "desc" },
      take: 6,
      select: {
        id: true,
        name: true,
        email: true,
        url: true,
        createdAt: true,
        user: { select: { name: true, email: true } },
      },
    }),
    db.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: {
        id: true,
        total: true,
        paymentStatus: true,
        orderStatus: true,
        createdAt: true,
        user: { select: { name: true, email: true } },
      },
    }),
  ]);

  return {
    storeCount,
    pendingStoreCount,
    productCount,
    userCount,
    orderCount,
    revenue: paidOrders.reduce((sum, order) => sum + order.total, 0),
    pendingStores,
    recentOrders,
  };
};

export const getSellerDashboardData = async (storeUrl: string) => {
  const user = await currentUser();

  if (!user) throw new Error("Unauthenticated.");
  if (user.privateMetadata.role !== "SELLER") {
    throw new Error(
      "Unauthorized Access: Seller Privileges Required for Entry."
    );
  }

  const store = await db.store.findUnique({
    where: { url: storeUrl },
  });

  if (!store) throw new Error("Store not found.");
  if (store.userId !== user.id) {
    throw new Error("You don't have permission to access this store.");
  }

  const [productCount, orderGroups, lowStockSizes, recentOrders] =
    await Promise.all([
      db.product.count({ where: { storeId: store.id } }),
      db.orderGroup.findMany({
        where: { storeId: store.id },
        select: {
          id: true,
          total: true,
          status: true,
          order: { select: { paymentStatus: true } },
        },
      }),
      db.size.findMany({
        where: {
          quantity: { lte: 5 },
          productVariant: { product: { storeId: store.id } },
        },
        orderBy: { quantity: "asc" },
        take: 6,
        select: {
          id: true,
          size: true,
          quantity: true,
          productVariant: {
            select: {
              variantName: true,
              product: { select: { name: true, slug: true } },
            },
          },
        },
      }),
      db.orderGroup.findMany({
        where: { storeId: store.id },
        orderBy: { createdAt: "desc" },
        take: 6,
        select: {
          id: true,
          total: true,
          status: true,
          createdAt: true,
          order: {
            select: {
              paymentStatus: true,
              user: { select: { name: true, email: true } },
            },
          },
        },
      }),
    ]);

  const paidGroups = orderGroups.filter(
    (group) => group.order.paymentStatus === "Paid"
  );

  return {
    store,
    productCount,
    orderCount: orderGroups.length,
    pendingOrderCount: orderGroups.filter((group) =>
      ["Pending", "Confirmed", "Processing"].includes(group.status)
    ).length,
    revenue: paidGroups.reduce((sum, group) => sum + group.total, 0),
    lowStockSizes,
    recentOrders,
  };
};

export const getAdminOrders = async () => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthenticated.");
  if (user.privateMetadata.role !== "ADMIN") {
    throw new Error("Unauthorized Access: Admin Privileges Required for Entry.");
  }

  return db.orderGroup.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      items: true,
      coupon: true,
      store: { select: { name: true, url: true } },
      order: {
        select: {
          id: true,
          paymentStatus: true,
          createdAt: true,
          user: { select: { name: true, email: true } },
        },
      },
    },
  });
};

export const getAdminCoupons = async () => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthenticated.");
  if (user.privateMetadata.role !== "ADMIN") {
    throw new Error("Unauthorized Access: Admin Privileges Required for Entry.");
  }

  return db.coupon.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      store: { select: { name: true, url: true } },
    },
  });
};

export const getStoreInventory = async (storeUrl: string) => {
  const user = await currentUser();
  if (!user) throw new Error("Unauthenticated.");
  if (user.privateMetadata.role !== "SELLER") {
    throw new Error(
      "Unauthorized Access: Seller Privileges Required for Entry."
    );
  }

  const store = await db.store.findUnique({
    where: { url: storeUrl },
  });
  if (!store) throw new Error("Store not found.");
  if (store.userId !== user.id) {
    throw new Error("You don't have permission to access this store.");
  }

  const sizes = await db.size.findMany({
    where: {
      productVariant: { product: { storeId: store.id } },
    },
    orderBy: { quantity: "asc" },
    include: {
      productVariant: {
        select: {
          id: true,
          variantName: true,
          sku: true,
          variantImage: true,
          product: { select: { id: true, name: true } },
        },
      },
    },
  });

  return sizes.map((size) => ({
    id: size.id,
    size: size.size,
    quantity: size.quantity,
    price: size.price,
    productId: size.productVariant.product.id,
    productName: size.productVariant.product.name,
    variantId: size.productVariant.id,
    variantName: size.productVariant.variantName,
    sku: size.productVariant.sku,
    image: size.productVariant.variantImage,
    storeUrl,
  }));
};
