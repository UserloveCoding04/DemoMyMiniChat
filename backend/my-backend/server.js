const express = require('express');
const path = require('path');
const cors = require('cors');
const oracledb = require('oracledb');

const app = express();
const port = 3000;
//Cho phép xử lý json từ client
app.use(express.json());
// Phục vụ file tĩnh trong thư mục /frontend
app.use(express.static(path.join(__dirname, "../../frontend")));
// Cho phép mọi nguồn gọi vào
app.use(cors()); 

const dbConfig = {
    user: "QL_miniChat",
    password: "minichat123",
    connectString: "localhost/orcl"
};

app.post('/register', async (req, res) => {
    let connection;
    try {
        const {username, email, pw, r_pw} = req.body;
        
        if (!username || !email || !pw || !r_pw)
        {
            return res.status(400).json({message: "Thiếu thông tin đăng ký!"});
        }

        if (pw != r_pw)
        {
            return res.status(400).json({message: "Mật khẩu không trùng khớp!"});
        }
        
        connection = await oracledb.getConnection(dbConfig);

        const checkSql = `SELECT COUNT(*) AS count FROM Dang_Ky 
                        WHERE username = :username OR email = :email`;

        const user_email = await connection.execute(checkSql, { username, email },
            { outFormat: oracledb.OUT_FORMAT_OBJECT });

        if (user_email.rows[0].count > 0) 
        {
            return res.status(400).json({ message: "Tài khoản hoặc email đã tồn tại!" });
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;
            if (!passwordRegex.test(pw)) {
                return res.status(400).json({
                    message: "Mật khẩu phải từ 6 ký tự, gồm chữ thường, chữ hoa, số và ký tự đặc biệt!"
                });
            }
        
        const result = await connection.execute(
            `insert into Dang_Ky (username, email, pw, r_pw) values (:username, :email, :pw, :r_pw)`,
                { username, email, pw, r_pw },
                { autoCommit: true }
        );
        console.log("Kết quả insert thành công:", result);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({message: 'Lỗi đăng ký hoặc thông tin đã tồn tại!'});
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

app.post("/login", async (req, res) => {
    const { usn_login, pw_login } = req.body;
    let connection;

    if (!usn_login || !pw_login) {
        return res.status(400).json({ message: "Thiếu thông tin đăng nhập!" });
    }

    try {
        connection = await oracledb.getConnection(dbConfig);

        const sql = `SELECT * FROM Dang_Ky
                    WHERE (username = :usn_login OR email = :usn_login) AND pw = :pw_login`;
        const result = await connection.execute(sql, {
            usn_login, 
            pw_login
        });

        if (result.rows.length > 0) {
            const username = result.rows[0][0];
            res.status(200).json({ message: "Đăng nhập thành công!", username });
        } else {
            res.status(401).json({ message: "Sai thông tin đăng nhập!" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi đăng nhập!" });
    } finally {
        if (connection) {
            try { await connection.close(); } catch (err) { console.error(err); }
        }
    }
});

app.get("/user/:username", async (req, res) => {
    const username = req.params.username;
    let connection;

    try {
        connection = await oracledb.getConnection(dbConfig);

        const result = await connection.execute(
            `SELECT username, email, pw 
            FROM Dang_Ky WHERE username = :username`,
            { username }
        );

        if (result.rows.length > 0) {
            res.status(200).json({
                username: result.rows[0][0],
                email: result.rows[0][1],
                pw: result.rows[0][2]
            });
        } else {
            res.status(404).json({ message: "Không tìm thấy người dùng!" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi server!" });
    } finally {
        if (connection) await connection.close();
    }
});

app.post('/update-password', async (req, res) => {
    const { username, newPassword } = req.body;
    if (!newPassword) {
        return res.json({ success: false, message: 'Thiếu dữ liệu' });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                message: "Mật khẩu phải từ 6 ký tự, gồm chữ thường, chữ hoa, số và ký tự đặc biệt!"
            });
        }

    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        await connection.execute(
            `UPDATE Dang_Ky SET pw = :new_pw WHERE username = :username`,
            { new_pw: newPassword, username },
            { autoCommit: true }
        );
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.json({ success: false, message: 'Lỗi server' });
    }
});


app.listen(port, () => {
    console.log(`Server đang chay tại http://localhost:${port}`);
});