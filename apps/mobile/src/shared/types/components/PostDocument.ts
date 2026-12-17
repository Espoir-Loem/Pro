import type { SharedDocument } from "../index";

export type PdfPagerProps = { document: SharedDocument; height?: number };

export type PdfPageProps = {
  page: number;
  total: number;
  title: string;
  width: number;
  height: number;
};
