-- CreateTable
CREATE TABLE "jadwal" (
    "id" SERIAL NOT NULL,
    "hari" VARCHAR(16) NOT NULL,
    "mata_kuliah" VARCHAR(120) NOT NULL,
    "jam" VARCHAR(5) NOT NULL,

    CONSTRAINT "jadwal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "jadwal_hari_jam_key" ON "jadwal"("hari", "jam");
