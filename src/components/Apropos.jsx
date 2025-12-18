import React from 'react'
import ValeurCard from '../layouts/ValeurCard'
import { FiStar } from "react-icons/fi";
import { LuHandHeart } from "react-icons/lu";
import { IoEarthSharp } from "react-icons/io5";
import { MdEmojiPeople } from "react-icons/md";

const Apropos = () => {

    const icon1 = <FiStar size={35} className="text-[#00A86B]" />
    const icon2 = <MdEmojiPeople size={35} className="text-[#00A86B]" />
    const icon3 = <LuHandHeart size={35} className="text-[#00A86B]" />
    const icon4 = <IoEarthSharp size={35} className="text-[#00A86B]" />

  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-between items-center lg:px-32 px-5 pt-24 lg:pt-16 gap-5">
      <div className='w-full'>
        <div className='items-center mb-10'>
            <h1 className='text-7xl font-semibold text-center'>A propos de nous</h1>
        </div>

        {/* Notre histoire */}

        <div className='flex justify-end gap-20'>
            <div className='flex justify-start text-justify  w-3/4 flex-col'>
                <h2 className='text-3xl font-semibold pb-5'>Notre histoire</h2>
                <p>
                    Fondé par une passionnée de nature et d’esthétique florale, notre atelier est né d’un rêve simple :
                    offrir des fleurs qui transmettent des émotions authentiques. 
                    <br/>
                    Au fil des années, nous avons développé un savoir-faire unique dans l'art floral, en mêlant créativité, élégance et respect des fleurs de saison.
                    <br/>
                    Chaque bouquet raconte une histoire.
                    <br/>
                    Chaque création est conçue avec amour, minutie et inspiration.
                </p>
            </div>
            <img
                src="/img/home.jpg"
                alt="Background"
                className="w-100 h-auto rounded-lg shadow-lg"
            />
        </div>

        {/* Notre mission */}

        <div className='flex justify-end gap-20 pt-4'>
            <img
                src="/img/home.jpg"
                alt="Background"
                className="w-100 h-auto rounded-lg shadow-lg"
            />
            <div className='flex justify-start text-justify  w-3/4 flex-col'>
                <h2 className='text-3xl font-semibold pb-5'>Notre mission</h2>
                <p>
                    Créer des compositions florales qui touchent, inspirent et rendent inoubliables les moments de votre vie :
                </p>
                <ul className="list-disc list-outside pl-6">
                    <li>Anniversaires</li>
                    <li>Mariages</li>
                    <li>Célébrations</li>
                    <li>Remerciements</li>
                    <li>Décorations d’intérieur</li>
                    <li>Evénements professionnels</li>
                </ul>
                <p>
                    Nous croyons profondément que les fleurs ont le pouvoir d’apporter de la joie, de la douceur et de la poésie dans le quotidien.
                </p>
            </div>  
        </div>

        {/* Nos valeurs */}
        <div>
            <h2 className='text-3xl font-semibold text-center pt-10 pb-10'>Nos valeurs</h2>

            <div className='flex flex-col lg:flex-row gap-5 pt-4'>
                <ValeurCard 
                    icon={icon1}
                    title="Créativité" 
                    description="Chaque bouquet est une création unique, pensée pour refléter votre personnalité ou l’émotion que vous souhaitez transmettre."
                />
                <ValeurCard 
                    icon={icon2}
                    title="Authenticité" 
                    description="Nous privilégions les fleurs fraîches, locales et de saison pour garantir une qualité optimale." 
                />
                <ValeurCard 
                    icon={icon3}
                    title="Bienveillance" 
                    description="Votre satisfaction est notre priorité. Nous vous accompagnons avec écoute et conseils personnalisés." 
                />
                <ValeurCard 
                    icon={icon4}
                    title="Ecoresponsabilité" 
                    description="Nous adoptons un mode de production respectueux de l’environnement : " 
                />
            </div>
        </div> 
      </div>
    </div>
  )
}

export default Apropos
