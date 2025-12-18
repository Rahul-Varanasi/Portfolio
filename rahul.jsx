import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 items-center px-10 py-20 gap-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-4">Hello, I'm <span className="text-blue-600">Varanasi Rahul</span></h1>
          <p className="text-lg leading-relaxed mb-6">
            Electronics & Communication Engineering student with experience in Full Stack Development,
            AI & ML, and Embedded Systems.
          </p>
          <Button className="rounded-2xl px-6 py-3 text-base">View My Portfolio</Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src="/rahul.jpg"
            alt="Rahul"
            className="w-72 h-72 rounded-full object-cover shadow-lg"
          />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="px-10 py-16 bg-white">
        <h2 className="text-3xl font-semibold text-blue-600 mb-6">About Me</h2>
        <p className="max-w-3xl leading-relaxed">
          I am pursuing B.Tech in Electronics and Communication Engineering at Ramachandra College of Engineering
          under JNTU Kakinada. I have hands-on experience in software development, AI concepts, and embedded systems.
        </p>
      </section>

      {/* EDUCATION & INTERNSHIPS */}
      <section className="px-10 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">Education</h3>
            <p><b>B.Tech (ECE)</b></p>
            <p>Ramachandra College of Engineering</p>
            <p className="text-sm text-slate-500">2022 – Present</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">Internships</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Full Stack MERN – SmartBridge (2025)</li>
              <li>AI & ML – IBM SkillBuild (2024)</li>
              <li>Embedded Systems & IoT – Black Buck (2024)</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* PROJECTS */}
      <section className="px-10 py-16 bg-white">
        <h2 className="text-3xl font-semibold text-blue-600 mb-6">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {["Online Complaint Registration System", "NestHunt – Real Estate Platform", "QR Code Generator", "Automatic Door Sensor System"].map((project, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">{project}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* SKILLS & CONTACT */}
      <section className="px-10 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">Skills</h3>
            <p>Python, SQL, HTML, CSS</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">Contact</h3>
            <p>📞 9398035655</p>
            <p>📧 rahulvaranasi2004@gmail.com</p>
            <p>🔗 LinkedIn | GitHub</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
