import { Layout, Typography } from "antd";
import { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";

const { Header, Content } = Layout;
const { Title } = Typography;

export default function App() {
  const [invoice, setInvoice] = useState(null);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header>
        <Title style={{ color: "white", margin: 0 }} level={3}>
          Invoice Generator
        </Title>
      </Header>

      <Content style={{ padding: 24, maxWidth: 900, margin: "auto" }}>
        <InvoiceForm setInvoice={setInvoice} />

        {invoice && (
          <>
            <br />
            <InvoicePreview invoice={invoice} />
          </>
        )}
      </Content>
    </Layout>
  );
}
