# My Understanding

## 1. Explain how and why you divided the app's UI into components

แบ่งหน้า Pages และ ให้มีแค่ HomePage และ OwnerPage อ้างอิงจาก Navbar และส่วนที่เหลือคือการดึงเอามาใช้ในแต่ละหน้าเลยให้เปลี่ยนไปเป็น Components แทน เพราะบางอันต้องใช้ซ้ำบ่อย และบางอันก็ถูกเรียกด้วย Menu ที่เป็น NavLink

## 2. What state variables did you created and why?

State ที่ใช้มีใน comp `UserTable` คือ `setMembers` เพื่อให้ rerender ค่าที่ได้จากการ fetch และเอาค่าที่ได้ไป map ส่วน comp `AdminTable` อันนี้จะเพิ่มมา 3 ตัว คือ `setName`, `setLastname`, `setPosition` 3 ตัวนี้หลักๆเอาไว้รับค่า `Onchange` จากช่อง input เวลา user พิมพ์ข้อความลงในช่อง state ก็จะปรับข้อมูลตาม

## 3. How did you manage these states? Was it via Passing Props or React Context, why?

ไม่ได้ใช้การส่ง props ข้าม componenets หรือใช้ Context ครับ สร้างการดึง api แยกของแต่ละหน้าเลย

## 4. Explain how and why you used the useEffect hook?

ใช้ fetch ข้อมูลจาก api เอามาแปลงเป็น JSOn แล้วไปเก็บใน state เพื่อใช้งานต่อครับ

## 5. Explain whether you could and why, you would use fetch() without using useEffect?

ในโค้ดมีการใช้กับ 2 ฟังก์ชั่นที่ fetch มาตรงๆไม่ผ่าน useEffect ครับ คือ `handleSave` กับ `handleDelete` และแจ้ง method ไปที่ api และหลังจากจบฟังก์ชั่นไปเปลี่ยนที่ state โดยตรง

## 6. Explain whether the use of fetch() should be synchronous or asynchronous, why?

เป็น Async ให้ทำงานเบื้องหลังโดยหน้าเว็บส่วนอื่นๆยังใช้ได้ปกติ

## 7. Other notes and questions

ตรง Navlink ยังไม่ค่อยเข้าใจการทำงานครับ อยากรู้ว่ามันเหมาะกับการใช้กับ Menu Sidebar ที่เป็นแท็ก Aside ใช่ไหม เดี๋ยวตรงนี้ไปหาข้อมูลเพิ่มเติมครับ