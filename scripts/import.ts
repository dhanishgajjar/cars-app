import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { parse } from 'csv-parse/sync';
import { readFileSync } from 'fs';

interface CsvRow {
  name: string;
  mpg: string;
  cylinders: string;
  displacement: string;
  horsepower: string;
  weight: string;
  acceleration: string;
  model_year: string;
  origin: string;
}

initializeApp({
  credential: cert('./scripts/service-account.json'),
});

const db = getFirestore();

async function main() {
  const csv = readFileSync('./scripts/automobile.csv', 'utf-8');
  const rows = parse(csv, { columns: true, skip_empty_lines: true }) as CsvRow[];

  const cars = rows.map((row) => ({
    name: row.name,
    mpg: Number(row.mpg),
    cylinders: Number(row.cylinders),
    displacement: Number(row.displacement),
    horsepower: Number(row.horsepower),
    weight: Number(row.weight),
    acceleration: Number(row.acceleration),
    model_year: Number(row.model_year),
    origin: row.origin,
  }));

  const batch = db.batch();
  const carsCol = db.collection('cars');

  for (const car of cars) {
    const docRef = carsCol.doc();
    batch.set(docRef, car);
  }

  await batch.commit();
  console.log(`Imported ${cars.length} cars`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
