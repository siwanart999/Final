import { Card, Col, Row, Typography } from 'antd'

const { Title, Paragraph, Text } = Typography

function Home() {
  return (
    <div className="page">
      <Card className="hero-card">
        <Title level={2}>คำนวณกำไรและขาดทุนแบบง่าย ๆ</Title>
        <Paragraph>
          แอปนี้ช่วยให้คุณคำนวณผลกำไรหรือขาดทุนเป็นเปอร์เซ็นต์อย่างรวดเร็วและเข้าใจง่าย
        </Paragraph>
      </Card>

      <Row gutter={[16, 16]} className="home-grid">
        <Col xs={24} md={12}>
          <Card className="info-card">
            <Title level={4}>สูตรที่ใช้</Title>
            <Paragraph>
              เปอร์เซ็นกำไร/ขาดทุน =  × 100%
            </Paragraph>
            <Text type="secondary">ถ้าผลลัพธ์เป็นค่าบวก แปลว่าได้กำไร ถ้าค่าลบ แปลว่าเสียเงิน</Text>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card className="info-card">
            <Title level={4}>เมนูในแอป</Title>
            <Paragraph>
              - คำนวณกำไร/ขาดทุนจากราคาขายและราคาทุน <br />
              - ดูสินค้าจาก API ในรูปแบบ Card แบบ Responsive <br />
              - Redirect ไปยังหน้าหลักเมื่อหน้าไม่พบ
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Home
