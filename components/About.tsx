import Image from 'next/image';

// Definisikan tipe untuk setiap skill
type Skill = {
    name: string;
    iconPath: string; // Path ke logo
};

// Data skill dengan path ikon
const skills: Skill[] = [
    { name: 'HTML', iconPath: '/icons/html.png' },
    { name: 'CSS', iconPath: '/icons/css.png' },
    { name: 'JavaScript', iconPath: '/icons/javascript.png' },
    { name: 'TypeScript', iconPath: '/icons/typescript.png' },
    { name: 'React', iconPath: '/icons/react.png' },
    { name: 'Next.js', iconPath: '/icons/nextjs.png' },
];

export default function About() {
    return (
        <section id="about" className="bg-dark-subtle">
        <div className="container">
            <h2 className="text-center mb-5">Tentang Saya</h2>
            <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
                <p className="lead">
                Halo! Saya Delvyn Putra, seorang Web Developer yang bersemangat dalam menciptakan
                aplikasi web yang menarik dan fungsional. Dengan pengalaman dalam berbagai teknologi web,
                saya berkomitmen untuk membangun solusi digital yang inovatif dan responsif.
                </p>
                <p className="fw-bold mt-4 mb-4">Teknologi yang saya kuasai:</p>

                <div className="d-flex flex-wrap justify-content-center gap-4">
                {skills.map((skill) => (
                    <div key={skill.name} className="d-flex flex-column align-items-center">
                    <Image
                        src={skill.iconPath}
                        alt={`${skill.name} Logo`}
                        width={50}
                        height={50}
                        className="mb-2"
                    />
                    <small className="text-light">{skill.name}</small>
                    </div>
                ))}
                </div>

            </div>
            </div>
        </div>
        </section>
    );
}