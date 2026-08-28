import { useState, useEffect } from "react";

import ButtonMenu from "./ButtonMenu";

export default function AdminTable() {
  const [members, setMembers] = useState([]);
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [position, setPosition] = useState("");

  useEffect(() => {
    //ดึง api ไปเก็บไว้ที่  State setMember เหมือนหน้า User ปกติ
    async function fetchMembers() {
      const response = await fetch(
        "https://67eca027aa794fb3222e43e2.mockapi.io/members",
      );
      const data = await response.json();
      setMembers(data);
    }
    fetchMembers();
  }, []);

  async function handleSave() {
    const response = await fetch(
      "https://67eca027aa794fb3222e43e2.mockapi.io/members", //ต่อ api เหมือนเดิมเพื่อขอข้อมูล
      {
        method: "POST", //บอก api ว่าเราขอ post นะ (post ในที่นี้คือเพิ่มข้อมูลใหม่)
        headers: { "Content-Type": "application/json" }, //แจ้งว่าจะส่งข้อมูลไปในรูปแบบ JSON
        body: JSON.stringify({ name, lastname, position }), //เอาค่าที่ได้จาก State มาแพ็คให้เป็น JSON
      },
    );
    const newMember = await response.json(); //รอข้อมูลเก่าจากทาง Server กลับมา แล้วแปลงเป็ฯ JSON

    setMembers([...members, newMember]); //ใส่ Spread Operator ... ให้มันเอาข้อมูลเก่ามาวางก่อน และเพิ่ม newMember ถ้าไม่ใส่ ... มันจะกลายเป็นกล่องซ้อนกล่องข้อมูลเสีย
    setName(""); //เปลี่ยน State ให้กลับมาเป็นค่าว่าง
    setLastname(""); //เปลี่ยน State ให้กลับมาเป็นค่าว่าง
    setPosition(""); //เปลี่ยน State ให้กลับมาเป็นค่าว่าง
  }

  async function handleDelete(id) {
    await fetch(
      `${"https://67eca027aa794fb3222e43e2.mockapi.io/members/:memberId"}`,
      //ข้างบนลบข้อมูลแค่ฝั่ง Front-End ถ้าจะลบจริงใช้แบบนี้ `https://67eca027aa794fb3222e43e2.mockapi.io/members/${id}`,
      { method: "DELETE" },
    );
    setMembers(members.filter((member) => member.id !== id)); //สั่ง filter ทุกข้อมูล แล้วดูจากเลขไอดีที่รับค้าเข้าฟังก์ชั่นมาจาก  onClick={() => handleDelete(member.id) ถ้าคนไหนที่ไม่ตรงกับเลขที่รับค่ามาให้ผ่านไปจนกว่าจะจเอเลข id ที่ตรงกันและสั่งลบ
  }

  return (
    <>
      <ButtonMenu />
      <div className="mx-auto w-full max-w-3xl px-10 pb-10">
        <h2 className="mb-4 font-bold">Create User Here</h2>
        <div className="mb-6 flex gap-4">
          <input
            className="rounded border border-gray-300 bg-white px-4 py-2"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)} //Trigger เวลามีคนพิมพ์ให้ไปเก็บข้อมูลใน State ของแต่ละตัว
          />
          <input
            className="rounded border border-gray-300 bg-white px-4 py-2"
            placeholder="Last Name"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)} //Trigger เวลามีคนพิมพ์ให้ไปเก็บข้อมูลใน State ของแต่ละตัว
          />
          <input
            className="rounded border border-gray-300 bg-white px-4 py-2"
            placeholder="Position"
            value={position}
            onChange={(e) => setPosition(e.target.value)} //Trigger เวลามีคนพิมพ์ให้ไปเก็บข้อมูลใน State ของแต่ละตัว
          />
          <button
            className="rounded bg-indigo-600 px-6 py-2 font-semibold text-white"
            onClick={handleSave}
          >
            Save
          </button>
        </div>

        <table className="w-full max-w-3xl border border-gray-300 bg-white">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 py-2">Name</th>
              <th className="border border-gray-300 py-2">Last Name</th>
              <th className="border border-gray-300 py-2">Position</th>
              <th className="border border-gray-300 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td className="border border-gray-300 py-2 text-center">
                  {member.name}
                </td>
                <td className="border border-gray-300 py-2 text-center">
                  {member.lastname}
                </td>
                <td className="border border-gray-300 py-2 text-center">
                  {member.position}
                </td>
                <td className="border border-gray-300 py-2 text-center">
                  <button
                    className="font-semibold text-red-600"
                    onClick={() => handleDelete(member.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
