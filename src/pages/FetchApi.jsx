import { useEffect, useState } from 'react'
import { Alert, Card, Col, Row, Spin, Typography } from 'antd'

const { Title, Paragraph } = Typography

function FetchApi() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products')
        if (!response.ok) {
          throw new Error('Unable to fetch products')
        }

        const data = await response.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <div className="page">
      <Card className="hero-card">
        <Title level={2}>สินค้าจาก Fake Store API</Title>
        <Paragraph>แสดงข้อมูลสินค้ารูปแบบ Card และ Responsive ในทุกหน้าจอ</Paragraph>
      </Card>

      {loading ? (
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Spin size="large" />
        </div>
      ) : error ? (
        <Alert type="error" message={error} style={{ marginTop: 24 }} />
      ) : (
        <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
          {products.map((product) => (
            <Col key={product.id} xs={24} sm={12} lg={8}>
              <Card className="product-card" cover={<img alt={product.title} src={product.image} />}>
                <div className="product-title">{product.title}</div>
                <Paragraph strong style={{ marginTop: 8 }}>
                  ราคา: ${product.price}
                </Paragraph>
                <div className="product-category">{product.category}</div>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}

export default FetchApi
