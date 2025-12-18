import { PDFDownloadLink } from "@react-pdf/renderer";
import InvoicePDF from "./InvoicePDF";
import { Button } from "antd";

export default function InvoicePreview({ invoice }) {
    return (
        <PDFDownloadLink
            document={<InvoicePDF invoice={invoice} />}
            fileName="invoice.pdf"
        >
            {({ loading }) => (
                <Button type="primary" loading={loading}>
                    Download Invoice PDF
                </Button>
            )}
        </PDFDownloadLink>
    );
}
