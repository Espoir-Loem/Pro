import { FlatList, Text, View } from "react-native";
import { useLayoutSize } from "../hooks/useLayoutSize";
import { pdfPageKey, pdfPageLabel, pdfPreviewPages } from "../utils/pdfPages";
import { colors } from "../utils/theme";
import type { PdfPagerProps, PdfPageProps } from "../types/components/PostDocument";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

const fallbackHeight = 420;

export function PdfPager({ document, height }: PdfPagerProps) {
  const { size, onLayout } = useLayoutSize();
  const pageHeight = height ?? fallbackHeight;
  return (
    <View
      onLayout={onLayout}
      className={height ? "flex-1 bg-[#F4F1EA]" : "overflow-hidden rounded-[12px] bg-[#F4F1EA]"}
      style={height ? undefined : undefined}
    >
      <FlatList
        data={pdfPreviewPages(document.pages)}
        keyExtractor={pdfPageKey}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={(info) => (
          <PdfPage
            page={info.item}
            total={document.pages}
            title={document.title}
            width={size.width}
            height={pageHeight}
          />
        )}
      />
    </View>
  );
}

function PdfPage({ page, total, title, width, height }: PdfPageProps) {
  return (
    <View style={{ width, height }} className="items-center justify-center px-5">
      <PageCard page={page} total={total} title={title} />
    </View>
  );
}

function PageCard({ page, total, title }: Omit<PdfPageProps, "width" | "height">) {
  return (
    <SquircleView
      radius={18}
      fill={colors.surface}
      stroke={colors.line}
      className="w-full flex-1 my-16 items-center justify-center p-6"
    >
      <AppIcon name="doc.text" size={40} tintColor={colors.muted} />
      <Text className="mt-4 text-center text-lg font-bold text-ink">{title}</Text>
      <Text className="mt-2 text-sm text-muted">{pdfPageLabel(page, total)}</Text>
    </SquircleView>
  );
}
