import { useEffect } from 'react'
import { Button, Card, InputNumber, Typography } from 'antd'

const { Title, Paragraph, Text } = Typography

function Calculate({ sellingPrice, costPrice, result, setSellingPrice, setCostPrice, setResult }) {
  useEffect(() => {
    const selling = Number(sellingPrice)
    const cost = Number(costPrice)

    if (Number.isFinite(selling) && Number.isFinite(cost) && cost !== 0) {
      const percentage = ((selling - cost) / cost) * 100
      setResult(percentage.toFixed(2))
    } else {
      setResult(0)
    }
  }, [sellingPrice, costPrice, setResult])

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  const handleReset = () => {
    setSellingPrice(0)
    setCostPrice(0)
    setResult(0)
  }

  const numericResult = Number(result)
  const resultClassName =
    Number.isFinite(numericResult) && numericResult > 0
      ? 'result-badge result-positive'
      : Number.isFinite(numericResult) && numericResult < 0
        ? 'result-badge result-negative'
        : 'result-badge'

  return (
    <div className="page">
      <Card className="calculator-card">
        <Title level={2}>คำนวณกำไร/ขาดทุนเป็นเปอร์เซ็นต์</Title>
        <Paragraph>กรอกข้อมูลตัวเลขด้านล่าง แล้วกดปุ่มคำนวณ</Paragraph>

        <form className="calculator-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-label">
              <span>ราคาขาย</span>
              <InputNumber
                min={0}
                step={0.01}
                value={Number(sellingPrice)}
                onChange={(value) => setSellingPrice(value ?? 0)}
                style={{ width: '100%' }}
              />
            </label>

            <label className="form-label">
              <span>ราคาทุน</span>
              <InputNumber
                min={0}
                step={0.01}
                value={Number(costPrice)}
                onChange={(value) => setCostPrice(value ?? 0)}
                style={{ width: '100%' }}
              />
            </label>
          </div>

          <div className="form-actions">
            <Button onClick={handleReset}>ล้างค่า</Button>
          </div>
        </form>
      </Card>

      <Card className="result-card" style={{ marginTop: 20 }}>
        <Title level={4}>ผลลัพธ์</Title>
        <div className={resultClassName}>{result}</div>
        <Paragraph style={{ marginTop: 12 }}>
          <Text strong>สูตร:</Text> ((ราคาขาย - ราคาทุน) / ราคาทุน) × 100%
        </Paragraph>
      </Card>
    </div>
  )
}

export default Calculate
