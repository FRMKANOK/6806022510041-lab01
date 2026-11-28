// โหลดข้อมูลอุปกรณ์จาก public/data.json
// CP3: เปิด DevTools แท็บ Network แล้วหา request ของไฟล์นี้
const response = await fetch('/data.json')
const items = await response.json()

document.querySelector('#summary').textContent = `มีอุปกรณ์ ${items.length} รายการ`

// CP5: ให้ AI เขียนโค้ดต่อจากบรรทัดนี้
// แสดงอุปกรณ์แต่ละชิ้นใน <ul id="equipment-list"> พร้อมคำว่า "ว่าง" หรือ "ถูกยืม"
const equipmentList = document.querySelector('#equipment-list')

function getEquipmentIcon(name) {
  if (name.includes('กล้อง')) return '📷'
  if (name.includes('โปรเจกเตอร์')) return '📽️'
  if (name.includes('ไมโครโฟน')) return '🎙️'
  if (name.includes('ขาตั้ง')) return '📐'
  if (name.includes('แท็บเล็ต')) return '📱'
  if (name.includes('ลำโพง')) return '🔊'
  return '📦'
}

for (const item of items) {
  const li = document.createElement('li')
  const status = item.available ? 'ว่าง' : 'ถูกยืม'
  li.className = `equipment-card ${item.available ? 'is-available' : 'is-borrowed'}`

  li.innerHTML = `
    <div class="equipment-info">
      <span class="equipment-icon">${getEquipmentIcon(item.name)}</span>
      <span class="equipment-name">${item.name}</span>
    </div>
    <span class="badge ${item.available ? 'badge-available' : 'badge-borrowed'}">
      <span class="badge-dot"></span>
      ${status}
    </span>
  `
  equipmentList.appendChild(li)
}
