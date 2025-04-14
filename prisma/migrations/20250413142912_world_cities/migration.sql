-- CreateTable
CREATE TABLE "countries" (
    "iso2" TEXT NOT NULL,
    "iso3" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "countries_pkey" PRIMARY KEY ("iso2")
);

-- CreateTable
CREATE TABLE "cities" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "city_ascii" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "admin_name" TEXT,
    "capital" BOOLEAN NOT NULL DEFAULT false,
    "population" INTEGER,
    "iso2" TEXT NOT NULL,

    CONSTRAINT "cities_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "countries_iso2_key" ON "countries"("iso2");

-- CreateIndex
CREATE UNIQUE INDEX "countries_iso3_key" ON "countries"("iso3");

-- CreateIndex
CREATE INDEX "cities_iso2_idx" ON "cities"("iso2");

-- AddForeignKey
ALTER TABLE "cities" ADD CONSTRAINT "cities_iso2_fkey" FOREIGN KEY ("iso2") REFERENCES "countries"("iso2") ON DELETE RESTRICT ON UPDATE CASCADE;
