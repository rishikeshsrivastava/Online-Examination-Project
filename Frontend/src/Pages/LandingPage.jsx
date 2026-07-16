import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import circleTexture from '../assests/CIRCLE.png';
import { div } from "three/src/nodes/math/OperatorNode.js";
import { useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import '../styles/LandingPage.css';

export default function ThreeBackground() {
    const canvasRef = useRef();
    const [screen, setScreen] = useState("welcome");
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });
    const [signupData, setSignupData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const navigate = useNavigate();
    useEffect(() => {
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );

        camera.position.z = 3;

        const particlesGeometry = new THREE.BufferGeometry();
        const count = 3500;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const palette = [
        new THREE.Color("#E8231A"), // bold red
        new THREE.Color("#1A56C4"), // cobalt blue
        new THREE.Color("#F5C800"), // bright yellow
        new THREE.Color("#F47C20"), // orange
        new THREE.Color("#FFFFFF"), // white
        ];

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 10;
            positions[i3 + 1] = (Math.random() - 0.5) * 10;
            positions[i3 + 2] = (Math.random() - 0.5) * 10;

            const color = palette[Math.floor(Math.random() * palette.length)];

            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }

        const originalPositions = positions.slice();

        particlesGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(positions, 3)
        );
        particlesGeometry.setAttribute(
            "color",
            new THREE.BufferAttribute(colors, 3)
        );

        const textureLoader = new THREE.TextureLoader();

        const particleTexture = textureLoader.load(circleTexture);

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.22,
            transparent: true,
            map: particleTexture,
            alphaTest: 0.001,
            vertexColors: true,
            sizeAttenuation: true
        });

        const particles = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particles);

        

        if (!canvasRef.current) return;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvasRef.current,
            antialias: true
        });

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        renderer.setClearColor(0xf8f8f8);

        let animId;
        const clock = new THREE.Clock();

        const mouse = {
            x: 999,
            y: 999
        };

        window.addEventListener("mousemove", (event) => {

            mouse.x = (event.clientX / window.innerWidth) * 10 - 5;

            mouse.y = -((event.clientY / window.innerHeight) * 10 - 5);

        });

        function animate() {
            const elapsedTime = clock.getElapsedTime();
            particles.rotation.x = elapsedTime * 0.03;
            particles.position.x = Math.sin(elapsedTime * 0.3) * 0.2;
            particles.rotation.y = elapsedTime * 0.03;
            particles.position.y = Math.sin(elapsedTime * 0.3) * 0.2;
            particles.rotation.z = elapsedTime * 0.03;
            particles.position.z = Math.sin(elapsedTime * 0.3) * 0.2;
            const positionArray = particles.geometry.attributes.position.array;
            const mouseWorld = new THREE.Vector3(mouse.x, mouse.y, 0);
            const mouseLocal = particles.worldToLocal(mouseWorld.clone());
            for (let i = 0; i < count; i++) {

            const i3 = i * 3;

            const originalX = originalPositions[i3];
            const originalY = originalPositions[i3 + 1];

            const dx = originalX - mouseLocal.x;
            const dy = originalY - mouseLocal.y;

            const distance = Math.sqrt(
                dx * dx + dy * dy
            );

            if (distance < 0.5) {

                const force =
                    (0.5 - distance) / 0.5;

                positionArray[i3] =
                    originalX +
                    dx * force * 0.5;

                positionArray[i3 + 1] =
                    originalY +
                    dy * force * 0.5;

            } else {

                positionArray[i3] = originalX;

                positionArray[i3 + 1] = originalY;
            }
        }

            particles.geometry.attributes.position.needsUpdate = true;
            renderer.render(scene, camera);
            animId = requestAnimationFrame(animate);
        }

        animate();
        return () => {
            cancelAnimationFrame(animId);
            renderer.dispose();
            particlesGeometry.dispose();
            particlesMaterial.dispose();
        };
    }, []);

    async function handleLogin() {

        try {

            const response = await fetch(
                "http://localhost:8080/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(loginData)
                }
            );

            const token = await response.text();
            localStorage.setItem("token", token);
            navigate("/dashboard");

        } catch (error) {

            console.error(error);
        }
    }

    async function handleSignup() {

        if (
            signupData.password !==
            signupData.confirmPassword
        ) {

            alert("Passwords do not match");
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:8080/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: signupData.username,
                        email: signupData.email,
                        password: signupData.password
                    })
                }
            );

            const result = await response.text();

            console.log(result);

            alert("Account Created");

            setScreen("login");

        } catch (error) {

            console.error(error);
        }
    }

    return (
    <div className="starting">
        <canvas ref={canvasRef} />

        <div className="starting-content">

            {screen === "welcome" && (
                <>
                    <h1>Welcome To This Example</h1>

                    <button
                        className="button-45"
                        role="button"
                        onClick={() => setScreen("login")}
                    >
                        Get Started
                    </button>
                </>
            )}

            {screen === "login" && (
                <div className="login-form">
                    <h2>Please, Authenticate</h2>

                    <input
                        type="email"
                        placeholder="Email"
                        className="input"
                        value={loginData.email}
                        onChange={(e) =>
                            setLoginData(prev => ({
                                ...prev,
                                email: e.target.value
                            }))
                        }
                    />

                    <br />
                    <br />

                    <input
                        type="password"
                        placeholder="Password"
                        className="input"
                        value={loginData.password}
                        onChange={(e) =>
                            setLoginData(prev => ({
                                ...prev,
                                password: e.target.value
                            }))
                        }
                    />

                    <br />
                    <br />

                    <button
                        className="login-btn"
                        onClick={handleLogin}
                    >
                        Login
                    </button>

                    <div className="signup-section">
                        <span>Don't have an account?</span>

                        <button
                            className="signup-link"
                            onClick={() => setScreen("signup")}
                        >
                            Sign Up →
                        </button>
                    </div>
                </div>
            )}

            {screen === "signup" && (
                <div className="signup-form">
                    <h2>Create Account</h2>

                <input
                    type="text"
                    placeholder="Full Name"
                    className="input"
                    value={signupData.username}
                    onChange={(e) =>
                        setSignupData(prev => ({
                            ...prev,
                            username: e.target.value
                        }))
                    }
                />

                    <br />
                    <br />

                    <input
                        type="email"
                        placeholder="Email"
                        className="input"
                        value={signupData.email}
                        onChange={(e) =>
                            setSignupData(prev => ({
                                ...prev,
                                email: e.target.value
                            }))
                        }
                    />

                    <br />
                    <br />

                    <input
                        type="password"
                        placeholder="Password"
                        className="input"
                        value={signupData.password}
                        onChange={(e) =>
                            setSignupData(prev => ({
                                ...prev,
                                password: e.target.value
                            }))
                        }
                        
                    />

                    <br />
                    <br />

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        className="input"
                        value={signupData.confirmPassword}
                        onChange={(e) =>
                            setSignupData(prev => ({
                                ...prev,
                                confirmPassword: e.target.value
                            }))
                        }
                        
                    />

                    <br />
                    <br />

                    <button
                        className="login-btn"
                        onClick={handleSignup}
                    >
                        Create Account
                    </button>
                    <div className="signup-section">
                        <span>Already have an account?</span>

                        <button
                            className="signup-link"
                            onClick={() => setScreen("login")}
                        >
                            Login →
                        </button>
                    </div>
                </div>
            )}

        </div>
    </div>
)
}   