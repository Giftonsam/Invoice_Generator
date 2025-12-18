
import { Button, Input, InputNumber, Space, Card } from "antd";
import { useState } from "react";

export default function InvoiceForm({ setInvoice }) {
    const [company, setCompany] = useState({
        name: "",
        address: "",
        location: "",
    });

    const [customer, setCustomer] = useState("");
    const [items, setItems] = useState([
        { name: "", qty: 1, price: 0 },
    ]);


    const addItem = () => {
        setItems([...items, { name: "", qty: 1, price: 0 }]);
    };

    const updateItem = (index, field, value) => {
        const updated = [...items];
        updated[index][field] = value;
        setItems(updated);
    };

    const generateInvoice = () => {
        setInvoice({
            invoiceNo: Date.now(),
            company,
            customer,
            items,
        });
    };


    return (
        <Card title="Invoice Details">
            <Space orientation="vertical" size="large" style={{ width: "100%" }}>
                <Input
                    placeholder="Customer Name"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                />

                <Card title="Company Details">
                    <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
                        <Input
                            placeholder="Company Name"
                            onChange={(e) =>
                                setCompany({ ...company, name: e.target.value })
                            }
                        />
                        <Input
                            placeholder="Street Address"
                            onChange={(e) =>
                                setCompany({ ...company, address: e.target.value })
                            }
                        />
                        <Input
                            placeholder="City, Country"
                            onChange={(e) =>
                                setCompany({ ...company, location: e.target.value })
                            }
                        />
                    </Space>
                </Card>


                <Card title="Items" type="inner">
                    {items.map((item, index) => (
                        <Space key={index} style={{ marginBottom: 8 }}>
                            <Input
                                placeholder="Item Name"
                                onChange={(e) =>
                                    updateItem(index, "name", e.target.value)
                                }
                            />
                            <InputNumber
                                placeholder="Qty"
                                min={1}
                                onChange={(value) =>
                                    updateItem(index, "qty", value)
                                }
                            />
                            <InputNumber
                                placeholder="Price"
                                min={0}
                                onChange={(value) =>
                                    updateItem(index, "price", value)
                                }
                            />
                        </Space>
                    ))}

                    <Button type="dashed" onClick={addItem} block>
                        + Add Item
                    </Button>
                </Card>

                <Button type="primary" onClick={generateInvoice}>
                    Generate Invoice
                </Button>
            </Space>
        </Card>
    );
}
