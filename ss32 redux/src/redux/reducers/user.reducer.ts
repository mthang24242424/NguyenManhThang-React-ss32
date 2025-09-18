const initialState = [
  {
    id: 1,
    userName: "Nguyễn Văn A",
    gender: "Nam",
    dateBirth: "12/12/2000",
    address: "Thanh Xuân, Hà Nội"
  },
  {
    id: 2,
    userName: "Trần Thị B",
    gender: "Nữ",
    dateBirth: "05/05/2001",
    address: "Cầu Giấy, Hà Nội"
  }
]

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    default:
      return state
  }
}

export default userReducer
