const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const stores = await prisma.store.findMany({
    select: {
      id: true,
      name: true,
      url: true,
      email: true,
      phone: true,
      status: true,
      userId: true,
      logo: true,
      cover: true,
      description: true,
      defaultShippingFeePerItem: true,
      defaultShippingFeeForAdditionalItem: true,
      defaultShippingService: true,
      shippingRates: {
        select: { id: true, shippingService: true, countryId: true },
        take: 5,
      },
    },
  });
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true },
  });
  const featured = await prisma.category.findMany({
    where: { featured: true },
    select: {
      id: true,
      name: true,
      url: true,
      _count: { select: { products: true } },
      subCategories: {
        where: { featured: true },
        select: {
          id: true,
          name: true,
          url: true,
          _count: { select: { products: true } },
        },
        orderBy: { products: { _count: "desc" } },
      },
    },
    orderBy: { products: { _count: "desc" } },
  });
  const offerTags = await prisma.offerTag.findMany({
    select: { id: true, name: true, url: true },
  });
  const sample = await prisma.product.findFirst({
    include: {
      variants: {
        include: { sizes: true, colors: true, images: true, specs: true },
      },
      specs: true,
      questions: true,
      category: true,
      subCategory: true,
      offerTag: true,
    },
  });
  const countries = await prisma.country.findMany({
    select: { id: true, name: true, code: true },
  });

  console.log(
    JSON.stringify(
      {
        stores,
        users,
        featured: featured.map((category) => ({
          ...category,
          top3: category.subCategories.slice(0, 3),
          emptyFeatured: category.subCategories.filter(
            (sub) => sub._count.products === 0
          ),
        })),
        offerTags,
        countries,
        sample: sample && {
          id: sample.id,
          name: sample.name,
          slug: sample.slug,
          brand: sample.brand,
          description: sample.description.slice(0, 500),
          shippingFeeMethod: sample.shippingFeeMethod,
          freeShippingForAllCountries: sample.freeShippingForAllCountries,
          category: sample.category.url,
          sub: sample.subCategory.url,
          offer: sample.offerTag,
          specs: sample.specs,
          questions: sample.questions,
          variant: sample.variants[0] && {
            variantName: sample.variants[0].variantName,
            slug: sample.variants[0].slug,
            sku: sample.variants[0].sku,
            keywords: sample.variants[0].keywords,
            weight: sample.variants[0].weight,
            isSale: sample.variants[0].isSale,
            saleEndDate: sample.variants[0].saleEndDate,
            variantImage: sample.variants[0].variantImage,
            sizes: sample.variants[0].sizes,
            colors: sample.variants[0].colors,
            images: sample.variants[0].images,
            specs: sample.variants[0].specs,
          },
        },
      },
      null,
      2
    )
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
