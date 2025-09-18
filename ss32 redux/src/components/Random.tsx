import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function Random() {
    const result =  useSelector((state) => state.random);
    const profile =  useSelector((state) => state.profile);
    const user = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const handleRandom = () =>{
        dispatch({type: "RANDOM", payload: Math.ceil(Math.random()*10)})
    }
  return (
    <div>
        <h2>Thông tin cá nhân</h2>
          <div>ID: {profile.id}</div>
          <div>Họ tên: {profile.fullName}</div>
          <div>Giới tính: {profile.gender}</div>
          <div>Ngày sinh: {profile.dateOfBirth}</div>
          <div>Địa chỉ: {profile.address}</div>
         <h2>Danh sách User</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {user.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.userName}</td>
              <td>{u.gender}</td>
              <td>{u.dateBirth}</td>
              <td>{u.address}</td>
              <td>
                <button>
                  Sửa
                </button>
                <button>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
        
        
        
        <h2>Random: {JSON.stringify(result)}</h2>
        <button onClick={handleRandom}>Random</button>
    </div>
  )
}
