import * as React from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { TypeAnimation } from 'react-type-animation';

export const Header = (): React.ReactNode => {
  // Once typed, the blinking cursor must stop (WCAG 2.2.2): show the plain text
  const [isTyped, setIsTyped] = React.useState(false);

  return (
    <header className="relative text-gray-900 antialiased bg-gradient-to-b from-[#dfdfdf] to-[#efefef]">
      <div className="text-lg text-center pt-8 md:pt-16">
        <h1 className="sr-only">Lionel Lebon</h1>

        <figure className="rounded-xl my-8 bg-transparent">
          <img
            id="lionellebon"
            src="/assets/img/lionellebon.webp"
            alt=""
            title="Lionel Lebon"
            width="512"
            height="512"
            {...{ fetchpriority: 'high' }}
            className="w-48 h-48 rounded-full mx-auto transition-transform hover:scale-125 motion-reduce:transition-none motion-reduce:hover:scale-100"
          />

          <figcaption className="font-medium mt-12">
            <div className="text-base italic">
              <span aria-hidden="true">👋 </span>Bonjour, je suis
            </div>

            <span className="sr-only">
              Lionel Lebon, alias @lebolnobel, Product Owner, naturaliste et
              photographe
            </span>

            {isTyped ? (
              <div
                aria-hidden="true"
                className="text-4xl font-extrabold text-slate-900"
              >
                Lionel Lebon
              </div>
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="hidden motion-reduce:block text-4xl font-extrabold text-slate-900"
                >
                  Lionel Lebon
                </div>
                <TypeAnimation
                  aria-hidden="true"
                  sequence={[
                    'Lionel Lebon',
                    1000,
                    '@lebolnobel',
                    1000,
                    'Product Owner',
                    1000,
                    'Naturaliste',
                    1000,
                    'Photographe',
                    1000,
                    'Lionel Lebon',
                    1000,
                    () => setIsTyped(true),
                  ]}
                  wrapper="div"
                  speed={22}
                  repeat={0}
                  className="motion-reduce:hidden text-4xl font-extrabold text-slate-900"
                />
              </>
            )}
          </figcaption>
        </figure>

        <div className="text-slate-600 text-center">
          <ul className="flex flex-wrap justify-center gap-x-4">
            <li>
              <span aria-hidden="true">📸 </span>Photographe
            </li>
            <li>
              <span aria-hidden="true">🌿 </span>Naturaliste
            </li>
            <li>
              <span aria-hidden="true">🐝 </span>Sensibiliser au monde du vivant
            </li>
          </ul>

          <p>
            <span aria-hidden="true">💻 </span>Product Owner{' '}
            <span className="text-base text-slate-500">@</span> Odoo
          </p>
        </div>

        <nav
          className="flex justify-center gap-4 mt-8"
          aria-label="Réseaux sociaux et contact"
        >
          <a
            href="https://instagram.com/lebolnobel"
            rel="noopener noreferrer"
            title="instagram/lebolnobel"
            className="icon-link"
            aria-label="Instagram"
          >
            <FaInstagram size="24" />
          </a>

          <a
            href="https://github.com/lebolnobel"
            rel="noopener noreferrer"
            title="github/lebolnobel"
            className="icon-link"
            aria-label="GitHub"
          >
            <FaGithub size="24" />
          </a>

          <a
            href="https://www.linkedin.com/in/lionellebon"
            rel="noopener noreferrer"
            title="LinkedIn/lionellebon"
            className="icon-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin size="24" />
          </a>

          <a
            href="mailto:me [AT] lionellebon.eu"
            rel="noopener noreferrer"
            title="Contactez-moi"
            className="icon-link"
            aria-label="Me contacter par e-mail"
          >
            <FaEnvelope size="24" />
          </a>
        </nav>
      </div>
    </header>
  );
};
