import { useRef, useEffect, useState } from "react";
import FadeIn from "./fade";
import FadeOut from "./fadeout";


function Folio() {
    const [step, setStep] = useState(0);
    const [active, setActive] = useState(false); // <-- controls when to start animation
    const skillSectionRef = useRef(null);

    const aboutRef = useRef(null);
    const [visible, setVisible] = useState(false);


    const skills = [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 70 },
        { name: "React", level: 70 },
        { name: "MongoDB", level: 45 },
        { name: "Figma", level: 70 },
        { name: "Photoshop", level: 90 },
        { name: "Illustrator", level: 50 },
    ];

    const maxStep = skills.length * 2;

    // 🔹 Observe when the skill section enters the viewport
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setActive(true);
                else setActive(false);
            },
            { threshold: 0.3 } // triggers when 30% of section is visible
        );

        if (skillSectionRef.current) observer.observe(skillSectionRef.current);

        return () => {
            if (skillSectionRef.current) observer.unobserve(skillSectionRef.current);
        };
    }, []);

    // 🔹 Step-based scroll logic (only active when section is visible)
    useEffect(() => {
        const handleScroll = (e) => {
            if (!active) return; // ignore scrolls before section visible

            if (e.deltaY > 0) {
                setStep((prev) => Math.min(prev + 1, maxStep));
            } else {
                setStep((prev) => Math.max(prev - 1, 0));
            }
        };

        window.addEventListener("wheel", handleScroll);
        return () => window.removeEventListener("wheel", handleScroll);
    }, [active, maxStep]);

    // 🔹 Calculate fill per skill
    const getSkillProgress = (index) => {
        const skillStep = index * 2;
        if (step <= skillStep) return 0;
        if (step === skillStep + 1) return 45;
        if (step >= skillStep + 2) return skills[index].level;
    };




    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setVisible(true);
            },
            { threshold: 0.4 } // trigger when 40% of section visible
        );

        if (aboutRef.current) observer.observe(aboutRef.current);

        return () => {
            if (aboutRef.current) observer.unobserve(aboutRef.current);
        };
    }, []);





    const aboutSectionRef = useRef(null);
    const workSectionRef = useRef(null);
    const skillSectionRef2 = useRef(null); // renamed to avoid conflict with your old ref


    const scrollToAbout = () => {
        aboutSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToWork = () => {
        workSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToSkill = () => {
        skillSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };


    const [bgDarkness, setBgDarkness] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const p = scrollTop / docHeight; // 0 → 1

            // TOP (bright)
            const r1 = 120, g1 = 110, b1 = 190;

            // BOTTOM (dark)
            const r2 = 70, g2 = 60, b2 = 120;

            // linear interpolation
            const r = r1 + (r2 - r1) * p;
            const g = g1 + (g2 - g1) * p;
            const b = b1 + (b2 - b1) * p;

            // opacity also slightly increases
            const opacity = 0.85 + p * 0.15;

            document.body.style.backgroundColor =
                `rgba(${r}, ${g}, ${b}, ${opacity})`;
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



    // initial color
    useEffect(() => {
        document.body.style.backgroundColor = "rgba(120,110,190,0.85)";
    }, []);




    useEffect(() => {
        const container = document.querySelector(".firefly-container");
        if (!container) return;

        const sizes = ["xs", "s", "m"];
        const count = 30;

        for (let i = 0; i < count; i++) {
            const fly = document.createElement("div");
            fly.classList.add("firefly");
            fly.classList.add(sizes[Math.floor(Math.random() * sizes.length)]);

            fly.style.top = Math.random() * 100 + "%";
            fly.style.left = Math.random() * 100 + "%";

            fly.style.animationDuration = 6 + Math.random() * 10 + "s";
            fly.style.animationDelay = Math.random() * 4 + "s";

            container.appendChild(fly);
        }
    }, []);



    const [scrollLocked, setScrollLocked] = useState(false);

    useEffect(() => {
        const handleScroll = (e) => {

            if (!active || scrollLocked) return;

            e.preventDefault();  // stop page scroll
            setScrollLocked(true);

            if (e.deltaY > 0) {
                setStep((prev) => {
                    const next = Math.min(prev + 1, maxStep);
                    return next;
                });
            } else {
                setStep((prev) => Math.max(prev - 1, 0));
            }

            // unlock scrolling after animation
            setTimeout(() => {
                setScrollLocked(false);
            }, 800); // same as your bar animation duration
        };

        window.addEventListener("wheel", handleScroll, { passive: false });
        return () => window.removeEventListener("wheel", handleScroll);
    }, [active, maxStep, scrollLocked]);



    const [isOn, setIsOn] = useState(false);


    const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

    useEffect(() => {
        const move = (e) => {
            setCursorPos({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);



    const text1 = "Design Rendered";
    const text2 = "Pixel by Pixel";

    let i = 0;
    let j = 0;
    const speed = 200;

    function typeLine1() {
        if (i < text1.length) {
            document.getElementById("line1").innerHTML += text1.charAt(i);
            i++;
            setTimeout(typeLine1, speed);
        } else {
            setTimeout(typeLine2, 300); // delay before line 2 starts
        }
    }

    function typeLine2() {
        if (j < text2.length) {
            document.getElementById("line2").innerHTML += text2.charAt(j);
            j++;
            setTimeout(typeLine2, speed);
        }
    }

    window.onload = typeLine1;




    useEffect(() => {
        const paragraph = document.getElementById("scrollText");

        const text = paragraph.innerText;
        const words = text.split(" ");

        paragraph.innerHTML = ""; // Remove original text

        // Rebuild as <span class="word">word</span>
        words.forEach((word) => {
            const span = document.createElement("span");
            span.textContent = word + " ";
            span.className = "word";
            paragraph.appendChild(span);
        });

        const spans = paragraph.querySelectorAll(".word");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        spans.forEach((span, index) => {
                            setTimeout(() => {
                                span.classList.add("show");
                            }, index * 350); // speed of reveal
                        });
                    }
                });
            },
            {
                threshold: 0.1,
            }
        );

        observer.observe(paragraph);
    }, []);



    const [blurOff, setBlurOff] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setBlurOff(true);
        }, 1700); // 3 seconds
    }, []);


    const [isOpen, setIsOpen] = useState(false)
    const [isOpen1, setIsOpen1] = useState(false)
    const [isOpen2, setIsOpen2] = useState(false)

    return (

        <div
            className="min-h-screen w-full">



            <div className="flex flex-col justify-center items-center h-screen w-full" >

                <p id="line1" className="font-[stack] text-[5rem] leading-none drop-shadow-text "></p>
                <p id="line2" className="font-[stack] text-[10rem] leading-none drop-shadow-text "></p>
            </div>

            <div className="w-full sticky top-0 flex justify-center z-999">
                <nav className="flex gap-6 bg-[#1b1840]/20 backdrop-blur-md px-5 py-1.5 rounded-full border border-peach-glow shadow-[0_0_15px_rgba(190,255,0,0.3)] sticky top-4 z-999">

                    <div className=" group w-10 h-10 bg-obi rounded-full flex items-center justify-center shadow-lg">
                        {isOn ? (
                            <img
                                src="/public/on.png"
                                className="w-6"
                                onClick={() => setIsOn(false)}
                            />
                        ) : (
                            <img
                                src="/public/off.png"
                                className="w-6 "
                                onClick={() => setIsOn(true)}
                            />
                        )}

                        <div className="absolute top-15 border-2 border-peach-glow bg-transparent text-obi text-xs px-3 py-1 rounded-full shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none">
                            Light up!
                        </div>
                    </div>

                    {/* PILL ITEM */}
                    <div onClick={scrollToAbout} className="group flex items-center gap-2 px-4 py-1 rounded-full transition-all duration-300 bg-obi/30">
                        <img
                            src="/public/about-64.png"
                            className="w-7 h-7 transition-transform duration-300 group-hover:scale-110 group-hover:animate-logo-bounce"
                            alt="About"
                        />
                        <p className="text-peach-glow text-lg font-black group-hover:translate-x-1 transition-all">
                            About
                        </p>
                    </div>

                    {/* PILL ITEM */}
                    <div onClick={scrollToWork} className="group flex items-center gap-2 px-4 py-1 rounded-full transition-all duration-300  bg-obi/30">
                        <img
                            src="/public/computer.png"
                            className="w-7 h-7 transition-transform duration-300 group-hover:scale-110 group-hover:animate-glitch"
                            alt="Project"
                        />
                        <p className="text-peach-glow text-lg font-black group-hover:translate-x-1 transition-all">
                            project
                        </p>
                    </div>

                    {/* PILL ITEM */}
                    <div onClick={scrollToSkill} className="group flex items-center gap-2 px-4 py-1 rounded-full transition-all duration-300 bg-obi/30 ">
                        <img
                            src="/public/skill.png"
                            className="w-7 h-7 transition-transform duration-300 group-hover:scale-110 group-hover:animate-sword-swing"
                            alt="Skill"
                        />
                        <p className="text-peach-glow text-lg font-black group-hover:translate-x-1 transition-all">
                            Skill
                        </p>
                    </div>

                </nav>
            </div>

            <div className="mt-30 h-screen">
                <p id="scrollText" className="font-[stack] font-black text-[3.5rem] leading-relaxed max-w-[900px] mx-auto mt-10 text-obi">
                    Even simple shapes, colors, and layouts can make a big difference.I’m still learning, but every new thing I try makes the web feel more exciting.
                </p>
            </div>


            <div className="w-full overflow-hidden whitespace-nowrap bg-obi ">
                <p className="font-[stack] inline-block animate-scroll text-peach-glow text-[3rem]">
                    Pixel by Pixel • Pixel by Pixel • Pixel by Pixel • Pixel by Pixel • Pixel by Pixel
                </p>
            </div>


            <div ref={aboutSectionRef} className="flex  items-center gap-20 h-screen content-center">
                <FadeOut>
                    <div className={`flex justify-start mt-10 ml-60 ${blurOff ? "blur-0" : "blur-xs"}`}>

                        <div className="shine group rounded-2xl overflow-hidden flex justify-start items-start "
                            style={{
                                width: "300px",
                                height: "300px",
                            }}
                        >
                            <img
                                src="/public/fyz.svg"
                                alt="fayaz"
                                className="rounded-2xl w-full h-full object-cover "
                            />
                            <div className="absolute right-2 bottom-37 border-2 border-peach-glow bg-transparent text-obi text-xs px-3 py-1 rounded-full shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none">
                                yeah! its me
                            </div>
                        </div>
                    </div>
                </FadeOut>

                <div className="mt-10">

                    <div className="w-fit max-w-[450px] text-left p-6 border-2 border-peach-glow rounded-3xl  bg-transparent">
                        <p className="font-black font-[stack] text-xl leading-relaxed max-w-[400px]  text-peach-glow">About</p>
                        <p className="font-[Baudot] font-medium text-sm leading-relaxed max-w-[400px]  text-obi">
                            Hey there, I’m Fayaz - a designer & frontend developer who loves working on the web and making sure it continues to be a place for everyone and for our creative, personal, and passions to live. I enjoy taking small ideas and turning them into interactive visuals that feel alive, expressive, and memorable.
                        </p>
                    </div>

                    <div className=" mt-3 flex justify-center gap-10 w-fit h-15 border-2 border-peach-glow rounded-4xl bg-transparent">

                        {/* GitHub */}
                        <div className="flex flex-col p-3 items-center">
                            <img
                                src="/public/git.png"
                                alt="Git"
                                className="w-7 h-7 hover:scale-140 transition"
                                onClick={() => window.open("https://github.com/FaYaZ024", "_blank")}
                            />
                            <p className="text-peach-glow text-xs ">Github</p>
                        </div>

                        {/* LinkedIn */}
                        <div className="flex flex-col p-3 items-center">
                            <img
                                src="/public/linkedin.svg"
                                alt="Linkedin"
                                className="w-6 h-6 hover:scale-140 transition"
                                onClick={() =>
                                    window.open("https://www.linkedin.com/in/fayaz-ahamed-k/", "_blank")
                                }
                            />
                            <p className="text-peach-glow text-xs ">In</p>
                        </div>


                        {/* Mail */}
                        <div className="flex flex-col p-3 items-center">
                            <img
                                src="/public/mail.png"
                                alt="Mail"
                                className="w-7 h-7 hover:scale-140 transition"
                                onClick={() => {
                                    navigator.clipboard.writeText("fayazahamed024@gmail.com");
                                    alert("Email copied: fayazahamed024@gmail.com");
                                }}
                            />
                            <p className="text-peach-glow text-xs ">Mail</p>
                        </div>




                    </div>
                </div>

            </div>

            <div ref={workSectionRef} className="h-screen flex justify-center gap-15 mt-20">
                <div className="h-130 border-2 border-peach-glow  w-80 rounded-3xl  mb-5 flex flex-col justify-between items-center py-6">

                    <p className="font-[stack] text-3xl ">Authsys</p>

                    <div
                        className={`relative w-full h-60 flex justify-center items-center transition-all duration-700
                    ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                    >

                        <img
                            src="/public/auth/1.png"
                            className="size-50 absolute top-0 left-1/2 -translate-x-1/2 rotate-[-5deg]"
                        />
                        <img
                            src="/public/auth/2.png"
                            className="size-50 absolute top-6 left-1/2 -translate-x-1/2 rotate[3deg]"
                        />
                        <img
                            src="/public/auth/3.png"
                            className="size-50 absolute top-12 left-1/2 -translate-x-1/2 rotate[-2deg]"
                        />

                    </div>

                    <div className="relative group flex justify-center items-end">
                        <img src={isOpen ? "/public/o-folder.svg" : "/public/cfolder.svg"} onClick={() => setIsOpen(!isOpen)} alt="" className="size-24 " />

                        <a
                            href="https://authsys-omega.vercel.app/"
                            target="_blank"
                            className="
                                    absolute bottom-[-10px] 
                                    opacity-0 group-hover:opacity-100 
                                    transition-opacity duration-300
                                     text-peach-glow text-sm
                                    "
                        >
                            Visit Project
                        </a>
                    </div>
                </div>
                <div className="h-130 border-2 border-peach-glow w-80 rounded-3xl  mb-5 flex flex-col justify-between items-center py-6">
                    <p className="font-[stack] text-3xl ">Viewport</p>

                    <div
                        className={`relative w-full h-60 flex justify-center items-center transition-all duration-700
                    ${isOpen1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                    >
                        <img
                            src="/public/view/1.png"
                            className="size-50 absolute top-0 left-1/2 -translate-x-1/2 rotate-[-5deg]"
                        />
                        <img
                            src="/public/view/2.png"
                            className="size-50 absolute top-6 left-1/2 -translate-x-1/2 rotate[3deg]"
                        />
                        <img
                            src="/public/view/3.png"
                            className="size-50 absolute top-12 left-1/2 -translate-x-1/2 rotate[-2deg]"
                        />
                    </div>

                    <div className="relative group flex justify-center items-end">
                        <img src={isOpen1 ? "/public/o-folder.svg" : "/public/cfolder.svg"} onClick={() => setIsOpen1(!isOpen1)} alt="" className="size-24 " />

                        <a
                            href="https://fayaz-s-viewport.web.app/"
                            target="_blank"
                            className="
                                    absolute bottom-[-10px] 
                                    opacity-0 group-hover:opacity-100 
                                    transition-opacity duration-300
                                     text-peach-glow text-sm
                                    "
                        >
                            Visit Project
                        </a>
                    </div>
                </div>
                <div className="h-130 border-2 border-peach-glow w-80 rounded-3xl  mb-5 flex flex-col justify-between items-center py-6">
                    <p className="font-[stack] text-3xl ">Graphizine</p>
                    <div className="relative group flex justify-center items-end">
                        <img src={isOpen2 ? "/public/o-folder.svg" : "/public/cfolder.svg"} onClick={() => setIsOpen2(!isOpen2)} alt="" className="size-24 " />
                        <a
                            href=""
                            target="_blank"
                            className="
                                    absolute bottom-[-10px] 
                                    opacity-0 group-hover:opacity-100 
                                    transition-opacity duration-300
                                     text-peach-glow text-sm
                                    "
                        >
                            Coming Soon
                        </a>
                    </div>

                </div>
            </div>


            <div
                ref={skillSectionRef}
                className="pt-3 mt-30"
            >

                {/* Skill Bars */}
                <div className="w-3/4 mx-auto space-y-10 select-none">
                    {skills.map((skill, index) => {
                        const progress = getSkillProgress(index);

                        return (
                            <div key={index} className="space-y-2 transition-all">
                                <div className="flex justify-between text-xl font-bold text-obi">
                                    <span>{skill.name}</span>
                                    <span>{progress}%</span>
                                </div>

                                <div className="w-full h-5 bg-[#3e2e6b] rounded-full overflow-hidden">
                                    <div
                                        className="h-5 bg-linear-to-r from-[#beff00] to-[#d7ff80] rounded-full shadow-[0_0_10px_#beff00] transition-all duration-700 ease-in-out"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="mt-50 h-screen">
                <p className="font-[stack] font-black text-[2rem] leading-relaxed max-w-[900px] mx-auto mt-10 text-obi">
                    You scrolled this far!  now you can feel the background is Darken? , i think you enjoyed each and every scroll.
                </p>

                {/* FIREFLY SECTION */}
                <div className="firefly-section relative h-[400px] w-full mt-40  ">
                    <div className="firefly-container absolute inset-0"></div>
                    <FadeOut>
                        <div className="relative w-fit h-fit bg-transparent rounded-4xl border-2 border-peach-glow p-5 text-obi">

                            {/* Small Torch Icon Inside Box */}


                            <p className="text-base font-medium pr-12">
                                click the invisible button to go top, turn on tourch
                            </p>
                        </div>

                    </FadeOut>

                    <div className="absolute right-10 top-10 w-fit h-fit bg-transparent 
              p-5 text-obi">

                        <p className="text-base font-medium max-w-[260px] leading-relaxed">
                            Thanks for scrolling  <br />
                            Want to connect? I'm just one click away ↓
                        </p>

                        <div className="flex gap-6 mt-4 justify-between flex-col items-center">
                            <img
                                src="/public/git.png"
                                className="w-8 hover:scale-125 transition"
                                onClick={() => window.open('https://github.com/FaYaZ024', '_blank')}
                            />

                            <img
                                src="/public/linkedin.svg"
                                className="w-8 hover:scale-125 transition"
                                onClick={() => window.open('https://www.linkedin.com/in/fayaz-ahamed-k/', '_blank')}
                            />

                            <img
                                src="/public/mail.png"
                                className="w-8 hover:scale-125 transition"
                                onClick={() => {
                                    navigator.clipboard.writeText('fayazahamed024@gmail.com');
                                    alert('Email copied!');
                                }}
                            />
                        </div>
                    </div>
                    {isOn && (
                        <div
                            className="cursor-light"
                            style={{
                                left: cursorPos.x,
                                top: cursorPos.y,
                            }}
                        >
                        </div>
                    )}

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
                        <div
                            className="bg-obi/30 rounded-full flex items-end p-4 "
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        >
                            <img
                                src="/public/jump.png"
                                alt="jump"
                                className="size-10 opacity-0 hover:scale-140 hover:opacity-100 transition-opacity duration-500"
                            />
                        </div>
                    </div>


                </div>
            </div>




        </div>



    )
}


export default Folio;
