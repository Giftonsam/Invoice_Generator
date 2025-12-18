import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
    page: {
        padding: 30,
        fontSize: 10,
        fontFamily: "Helvetica",
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20,
    },

    company: {
        fontSize: 12,
        fontWeight: "bold",
    },

    invoiceTitle: {
        fontSize: 20,
        color: "#1a3dab",
    },

    section: {
        border: "1 solid #000",
        marginBottom: 10,
    },

    sectionRow: {
        flexDirection: "row",
        borderBottom: "1 solid #000",
    },

    box: {
        width: "50%",
        padding: 8,
        borderRight: "1 solid #000",
    },

    boxRight: {
        width: "50%",
        padding: 8,
    },

    tableHeader: {
        flexDirection: "row",
        backgroundColor: "#1a3dab",
        color: "white",
        padding: 6,
    },

    row: {
        flexDirection: "row",
        borderBottom: "1 solid #000",
        padding: 6,
    },

    colItem: { width: "40%" },
    colQty: { width: "20%", textAlign: "center" },
    colRate: { width: "20%", textAlign: "right" },
    colAmt: { width: "20%", textAlign: "right" },

    totalsBox: {
        marginTop: 10,
        width: "40%",
        alignSelf: "flex-end",
        border: "1 solid #000",
        padding: 8,
        backgroundColor: "#e6f0ff",
    },

    bold: { fontWeight: "bold" },
});

export default function InvoicePDF({ invoice }) {
    const subTotal = invoice.items.reduce(
        (sum, i) => sum + i.qty * i.price,
        0
    );

    const taxRate = 0.05;
    const tax = subTotal * taxRate;
    const grandTotal = subTotal + tax;

    return (
        <Document>
            <Page size="A4" style={styles.page}>

                {/* HEADER */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.company}>
                            {invoice.company.name}
                        </Text>
                        <Text>{invoice.company.address}</Text>
                        <Text>{invoice.company.location}</Text>
                    </View>

                    <Text style={styles.invoiceTitle}>INVOICE</Text>
                </View>


                {/* INVOICE INFO */}
                <View style={styles.section}>
                    <View style={styles.sectionRow}>
                        <View style={styles.box}>
                            <Text>Invoice No:</Text>
                            <Text style={styles.bold}>{invoice.invoiceNo}</Text>
                        </View>
                        <View style={styles.boxRight}>
                            <Text>Date:</Text>
                            <Text style={styles.bold}>
                                {new Date().toLocaleDateString()}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.sectionRow}>
                        <View style={styles.box}>
                            <Text>Bill To:</Text>
                            <Text style={styles.bold}>{invoice.customer}</Text>
                        </View>
                        <View style={styles.boxRight}>
                            <Text>Payment:</Text>
                            <Text>Due on receipt</Text>
                        </View>
                    </View>
                </View>

                {/* TABLE */}
                <View style={styles.tableHeader}>
                    <Text style={styles.colItem}>Item</Text>
                    <Text style={styles.colQty}>Qty</Text>
                    <Text style={styles.colRate}>Rate</Text>
                    <Text style={styles.colAmt}>Amount</Text>
                </View>

                {invoice.items.map((item, i) => (
                    <View style={styles.row} key={i}>
                        <Text style={styles.colItem}>{item.name}</Text>
                        <Text style={styles.colQty}>{item.qty}</Text>
                        <Text style={styles.colRate}>{item.price}</Text>
                        <Text style={styles.colAmt}>
                            {item.qty * item.price}
                        </Text>
                    </View>
                ))}

                {/* TOTALS */}
                <View style={styles.totalsBox}>
                    <Text>Sub Total: ₹{subTotal}</Text>
                    <Text>Tax (5%): ₹{tax.toFixed(2)}</Text>
                    <Text style={styles.bold}>
                        Grand Total: ₹{grandTotal.toFixed(2)}
                    </Text>
                </View>

                <Text style={{ marginTop: 20 }}>
                    Thanks for your business!
                </Text>
            </Page>
        </Document>
    );
}
