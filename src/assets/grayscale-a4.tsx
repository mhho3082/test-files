import { Document, Link, Page, Path, Rect, Svg, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { AssetDefinition } from '../types.js';

const creationDate = new Date('1997-07-01T00:00:00.000Z');

const styles = StyleSheet.create({
  page: {
    paddingTop: 28,
    paddingRight: 40,
    paddingBottom: 36,
    paddingLeft: 40,
    backgroundColor: '#ffffff',
    color: '#111111',
    fontSize: 10,
    lineHeight: 1.45,
  },
  pageContent: {
    flex: 1,
  },
  firstHeader: {
    marginBottom: 18,
  },
  firstHeaderTitle: {
    fontSize: 15,
    fontWeight: 700,
  },
  firstHeaderMeta: {
    marginTop: 4,
    fontSize: 9,
    color: '#555555',
  },
  rule: {
    height: 1,
    backgroundColor: '#000000',
    opacity: 0.18,
    marginTop: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    marginTop: 8,
  },
  block: {
    flex: 1,
  },
  label: {
    fontSize: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: '#666666',
    marginBottom: 4,
  },
  value: {
    fontSize: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 700,
    marginBottom: 8,
  },
  paragraph: {
    marginBottom: 10,
  },
  table: {
    marginTop: 14,
    borderTop: '1 solid #222222',
    borderLeft: '1 solid #222222',
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableHeader: {
    backgroundColor: '#f3f3f3',
    fontWeight: 700,
  },
  cell: {
    paddingTop: 7,
    paddingRight: 8,
    paddingBottom: 7,
    paddingLeft: 8,
    borderRight: '1 solid #222222',
    borderBottom: '1 solid #222222',
    fontSize: 9,
  },
  col1: { flex: 2.4 },
  col2: { flex: 0.8, textAlign: 'right' },
  col3: { flex: 1.1, textAlign: 'right' },
  grid: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  panel: {
    flex: 1,
  },
  bullets: {
    marginTop: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  bullet: {
    width: 5,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#111111',
    marginTop: 5,
  },
  linkLine: {
    marginTop: 10,
    fontSize: 9,
    color: '#444444',
  },
  chartBox: {
    marginTop: 8,
    border: '1 solid #222222',
    padding: 8,
  },
  chartCaption: {
    marginTop: 6,
    fontSize: 8.5,
    color: '#555555',
  },
  secondPageIntro: {
    marginTop: 6,
    paddingTop: 14,
    borderTop: '1 solid #222222',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 10,
    borderTop: '1 solid #222222',
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: '#444444',
    fontSize: 9,
  },
});

const asset: AssetDefinition = {
  name: 'grayscale-a4',
  kind: 'pdf',
  formats: ['pdf'],
  variants: [{ suffix: 'a4', width: 595.28, height: 841.89 }],
  scales: [1],
  component: ({ width, height, filenameBase }) => {
    return (
      <Document
        title={filenameBase}
        author="test-files"
        subject="Grayscale A4 PDF fixture"
        creationDate={creationDate}
        modificationDate={creationDate}
      >
        <Page size={[width, height]} style={styles.page}>
          <View style={styles.pageContent}>
            <View style={styles.firstHeader}>
              <Text style={styles.firstHeaderTitle}>Placeholder document</Text>
              <Text style={styles.firstHeaderMeta}>Generic filler content · Neutral layout sample</Text>
              <View style={styles.rule} />
            </View>

            <View style={styles.row}>
              <View style={styles.block}>
                <Text style={styles.label}>Field A</Text>
                <Text style={styles.value}>Lorem ipsum</Text>
              </View>
              <View style={styles.block}>
                <Text style={styles.label}>Field B</Text>
                <Text style={styles.value}>Dolor sit amet</Text>
              </View>
              <View style={styles.block}>
                <Text style={styles.label}>Field C</Text>
                <Text style={styles.value}>Consectetur</Text>
              </View>
              <View style={styles.block}>
                <Text style={styles.label}>Field D</Text>
                <Text style={styles.value}>Adipiscing elit</Text>
              </View>
            </View>

            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitle}>Filler text</Text>
              <Text style={styles.paragraph}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat.
              </Text>
              <Text style={styles.paragraph}>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
                anim id est laborum. Integer vitae justo eget magna fermentum iaculis eu non diam.
              </Text>
              <Text style={styles.paragraph}>
                This document exists only as neutral placeholder content for rendering tests, layout checks, and
                file generation verification.
              </Text>
            </View>

            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeader]}>
                <Text style={[styles.cell, styles.col1]}>Column 1</Text>
                <Text style={[styles.cell, styles.col2]}>Qty</Text>
                <Text style={[styles.cell, styles.col3]}>State</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={[styles.cell, styles.col1]}>Placeholder row one</Text>
                <Text style={[styles.cell, styles.col2]}>12</Text>
                <Text style={[styles.cell, styles.col3]}>Alpha</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={[styles.cell, styles.col1]}>Placeholder row two</Text>
                <Text style={[styles.cell, styles.col2]}>04</Text>
                <Text style={[styles.cell, styles.col3]}>Beta</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={[styles.cell, styles.col1]}>Placeholder row three</Text>
                <Text style={[styles.cell, styles.col2]}>08</Text>
                <Text style={[styles.cell, styles.col3]}>Gamma</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={[styles.cell, styles.col1]}>Placeholder row four</Text>
                <Text style={[styles.cell, styles.col2]}>01</Text>
                <Text style={[styles.cell, styles.col3]}>Delta</Text>
              </View>
            </View>

            <View style={styles.grid}>
              <View style={styles.panel}>
                <Text style={styles.sectionTitle}>Bullet list</Text>
                <View style={styles.bullets}>
                  <View style={styles.bulletRow}>
                    <View style={styles.bullet} />
                    <Text style={styles.value}>Placeholder item one with a short line of filler text.</Text>
                  </View>
                  <View style={styles.bulletRow}>
                    <View style={styles.bullet} />
                    <Text style={styles.value}>Placeholder item two with another short line of filler text.</Text>
                  </View>
                  <View style={styles.bulletRow}>
                    <View style={styles.bullet} />
                    <Text style={styles.value}>Placeholder item three for layout balance and text wrapping.</Text>
                  </View>
                </View>
                <Text style={styles.linkLine}>
                  Reference link:{' '}
                  <Link src="https://example.com/" style={{ color: '#111111', textDecoration: 'underline' }}>
                    https://example.com/
                  </Link>
                </Text>
              </View>

              <View style={styles.panel}>
                <Text style={styles.sectionTitle}>Vector sample</Text>
                <View style={styles.chartBox}>
                  <Svg width="100%" height="110" viewBox="0 0 240 110">
                    <Rect x="0" y="0" width="240" height="110" fill="#fafafa" />
                    <Rect x="18" y="14" width="32" height="72" fill="#b7b7b7" />
                    <Rect x="64" y="30" width="32" height="56" fill="#d4d4d4" />
                    <Rect x="110" y="22" width="32" height="64" fill="#a9a9a9" />
                    <Rect x="156" y="42" width="32" height="44" fill="#cfcfcf" />
                    <Rect x="202" y="20" width="20" height="66" fill="#bdbdbd" />
                    <Path d="M18 94 L50 66 L80 72 L126 34 L172 44 L212 28" stroke="#222222" strokeWidth="2" fill="none" />
                    <Rect x="18" y="94" width="206" height="1" fill="#222222" />
                  </Svg>
                </View>
                <Text style={styles.chartCaption}>
                  The chart is only a compact vector placeholder, but it exercises the SVG path and shape stack.
                </Text>
              </View>
            </View>

            <View style={styles.footer}>
              <Text>placeholder.pdf</Text>
              <Text>Page 1 of 2</Text>
            </View>
          </View>
        </Page>

        <Page size={[width, height]} style={styles.page}>
          <View style={styles.pageContent}>
            <View style={styles.secondPageIntro}>
              <Text style={styles.sectionTitle}>Second page filler</Text>
              <Text style={styles.paragraph}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat.
              </Text>
              <Text style={styles.paragraph}>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
                anim id est laborum. Integer vitae justo eget magna fermentum iaculis eu non diam.
              </Text>
              <Text style={styles.paragraph}>
                Nunc sed velit dignissim sodales ut eu sem integer vitae. Vestibulum lorem sed risus ultricies tristique
                nulla aliquet enim tortor. Cras semper auctor neque vitae tempus quam pellentesque nec nam aliquam.
              </Text>
              <Text style={styles.paragraph}>
                This page exists to stress document flow, repeated pagination, and footer placement across multiple
                pages.
              </Text>
            </View>

            <View style={styles.footer}>
              <Text>placeholder.pdf</Text>
              <Text>Page 2 of 2</Text>
            </View>
          </View>
        </Page>
      </Document>
    );
  },
};

export default asset;
