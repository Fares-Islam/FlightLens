import { createReadStream } from "node:fs";
import { readdir } from "node:fs/promises";
import { parse } from "csv-parse";
import { fileWriter, parquetWriteRows } from "hyparquet-writer";
import { join } from "node:path";

const [inputLoc, outputLoc] = process.argv.slice(2);
const hasExtension = /\.[^./\\]+$/;
let files: string[] = [];

if (!inputLoc || !outputLoc) {
  throw new Error("Provide an input and output path.");
}

if (hasExtension.test(inputLoc)) {
  files[0] = inputLoc;
} else {
  for (const fileName of await readdir(inputLoc)) {
    files.push(join(inputLoc, fileName));
  }
}

const headersSet: Set<string> = new Set();

for (const file of files) {
  const parser = createReadStream(file).pipe(
    parse({ bom: true, to_line: 1, skip_empty_lines: true }),
  );

  for await (const extractedHeaders of parser) {
    (extractedHeaders as string[]).forEach((header) => headersSet.add(header));
  }
}

const headers = Array.from(headersSet);

async function* rows() {
  for (const file of files) {
    const parser = createReadStream(file).pipe(
      parse({ columns: true, bom: true, skip_empty_lines: true }),
    );

    for await (const rawRow of parser) {
      const row: Record<string, string | null> = {};

      for (const header of headers) {
        row[header] = rawRow[header] ?? null;
      }

      yield row;
    }
  }
}

await parquetWriteRows({
  writer: fileWriter(outputLoc),
  rows: rows(),
  columns: headers.map((name) => ({ name: name, nullable: true })),
  rowGroupSize: 50000,
});
