interface User {
    id: number;
    email: string;
    password: string;
    name: string;
}

const fakeUsers: User[] = [
    {
        id: 1,
        email: "user@gmail.com",
        password: "123456",
        name: "User"
    }
];

export const loginAPI = async (email: string, password: string) => {
    const user = fakeUsers.find(
        item =>
            item.email === email &&
            item.password === password
    );
    if (!user) {
        throw new Error("Email hoặc mật khẩu không chính xác");
    }
    const userInfo = {
        id: user.id,
        email: user.email,
        name: user.name
    };
    localStorage.setItem("user", JSON.stringify(userInfo));
    return userInfo;
};