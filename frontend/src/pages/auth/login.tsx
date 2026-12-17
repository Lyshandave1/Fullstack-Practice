import { useState } from "react";

export default function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Mananatiling naka-login pagkatapos mag-refresh kung may token na.
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));

    const login = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        // Ipadala ang email at password sa backend.
        const res = await fetch("http://localhost:5000/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!res.ok) return alert(data.message);

        // I-save ang token para hindi mawala ang login kapag nag-refresh.
        localStorage.setItem("token", data.token);
        setLoggedIn(true);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setLoggedIn(false);
    };

    if (loggedIn) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <h1 className="mb-4 text-2xl font-bold">Welcome!</h1>
                    <button
                        onClick={logout}
                        className="rounded bg-red-500 px-4 py-2 text-white"
                    >
                        Logout
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen items-center justify-center">
            <form onSubmit={login} className="w-80 space-y-3">
                <h1 className="text-2xl font-bold">Login</h1>

                <input
                    className="w-full rounded border p-2"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="w-full rounded border p-2"
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full rounded bg-blue-500 p-2 text-white"
                >
                    Login
                </button>
            </form>
        </div>
    );
}
