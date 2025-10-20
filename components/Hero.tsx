import Image from 'next/image';

export default function Hero() {
    return (
        <section
        id="home"
        className="d-flex align-items-center"
        style={{ minHeight: 'calc(100vh - 70px)' }}
        >
        <div className="container">
            <div className="row align-items-center">

            <div className="col-lg-7">
                <h1 className="display-3 fw-bold">Halo, saya Delvyn</h1>
                <p className="lead my-4">
                Saya seorang <span className="text-primary fw-bold">Web Developer</span>.
                <br />
                Spesialisasi dalam membangun aplikasi web modern.
                </p>
                <a href="#about" className="btn btn-primary btn-lg">
                Tentang Saya
                </a>
            </div>

            <div className="col-lg-5 d-none d-lg-block text-center">
                <Image
                src="/delpin.jpg"
                alt="Foto Profil [Nama Anda]"
                width={350}
                height={350}
                className="rounded-circle shadow-lg"
                style={{ objectFit: 'cover' }}
                priority
                />
            </div>

            </div>
        </div>
        </section>
    );
}