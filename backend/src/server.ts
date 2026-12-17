// 1. Pag-import ng mga kinakailangang libraries/packages
import express from "express"; // Framework para sa paggawa ng web server at API endpoints
import cors from "cors"; // Middleware para payagan ang frontend (kahit ibang port/domain) na makipag-communicate sa backend
import bcrypt from "bcrypt"; // Library para sa password hashing at secure na pagkumpara ng passwords
import jwt from "jsonwebtoken"; // Library para sa paggawa at pag-verify ng JSON Web Tokens (JWT) para sa authentication

// 2. Pag-initialize ng Express application
const app = express();

// 3. Middlewares
// Pinapayagan ang cross-origin requests mula sa frontend (hal. http://localhost:5173 papuntang port 5000)
app.use(cors({ origin: "http://localhost:5173" }));

// Binabasa at pina-parse ang mga incoming request na may JSON format sa req.body
app.use(express.json());

// 4. Mock User Data (Pansamantalang data para sa demonstration/testing)
// Sa production o totoong application, ito ay kinukuha mula sa database (hal. PostgreSQL, MySQL, MongoDB)
const user = {
    email: "admin@gmail.com",
    // Ang password na "123456" ay naka-hash gamit ang bcrypt na may 10 salt rounds para hindi naka-plain text
    password: bcrypt.hashSync("123456", 10),
};

// 5. Login Endpoint (POST /api/login)
// Dito nagpapadala ng credentials (email at password) ang user kapag nagla-log in
app.post("/api/login", async (req, res) => {
    // Kinukuha ang email at password mula sa body ng HTTP POST request
    const { email, password } = req.body;

    // Pagsusuri:
    // a. Tinitingnan kung tumutugma ang email sa naka-save na email
    // b. Gamit ang bcrypt.compare(), kinukumpara kung ang inilagay na plain password ay tumutugma sa naka-hash na password
    if (email !== user.email || !(await bcrypt.compare(password, user.password))) {
        // Kapag mali ang email o password, magbabalik ng HTTP 401 (Unauthorized) status code at error message
        return res.status(401).json({ message: "Invalid credentials" });
    }

    // Kapag tama ang credentials:
    // Gumagawa ng JWT token gamit ang email payload, secret key ("secret-key"), at expiration na 1 oras ("1h")
    const token = jwt.sign({ email }, "secret-key", { expiresIn: "1h" });

    // Ipinapadala ang token pabalik sa frontend bilang JSON response
    res.json({ token });
});

// 6. Pagpapatakbo ng Server
// Pinapakinggan ang mga incoming requests sa port 5000
app.listen(5000, () => {
    console.log("Server: http://localhost:5000");
});

