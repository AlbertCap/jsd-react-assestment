import { useEffect, useState } from "react";

import ButtonMenu from "./ButtonMenu";

export default function UserTable() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    async function fetchUser() {
      const response = await fetch(
        "https://67eca027aa794fb3222e43e2.mockapi.io/members",
      );
      const data = await response.json();
      setMembers(data); //เอาข้อมูล JSON ที่แปลงแล้วไปใส่ใน state Setmember
    }
    fetchUser();
  }, []); // [] หมายถึงให้ทำครั้งเดียวตอนเว็บรัน
  return (
    <div>
      <ButtonMenu />
      <div className="flex justify-center px-10 pb-10">
        <table className="w-full max-w-3xl border border-gray-300 bg-white">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 py-2">Name</th>
              <th className="border border-gray-300 py-2">Last Name</th>
              <th className="border border-gray-300 py-2">Position</th>
            </tr>
          </thead>
          <tbody>
            {members.map(
              (
                member, // map member  //เรียงตาม key ที่เป็น id ที่เริ่มจากศูนย์
              ) => (
                <tr key={member.id}>
                  <td className="border border-gray-300 py-2 text-center">{member.name}</td>
                  <td className="border border-gray-300 py-2 text-center">{member.lastname}</td>
                  <td className="border border-gray-300 py-2 text-center">{member.position}</td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
