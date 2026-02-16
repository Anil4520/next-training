import AboutUsDescription from '@/components/about-us/aboutUsDescription'
import AboutUsHero from '@/components/about-us/AboutUsHero'
import OurMission from '@/components/about-us/OurMission'
import OurTeams from '@/components/about-us/ourTeams'

const Page = () => {
  return (
    <div className=''>
        <AboutUsHero/>
        <AboutUsDescription/>
        <OurMission />
        <OurTeams/>
    </div>
  )
}

export default Page