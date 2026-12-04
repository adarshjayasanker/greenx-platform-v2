import SEO from '@/components/seo';
import { ServicesHero, ServicesGrid } from '@/features/services';
import usePublicServices from '../../features/services/hooks/usePublicServices';

const Services = () => {
    const {services, isLoading, error} = usePublicServices();
    return(
        <>
            <SEO title = "Services | Greenx Pest Control & Bird Netting" description = "Explore professional pest control and bird netting services from Greenx." />
            <ServicesHero/>
            {isLoading ? (
                <section className='py-20 text-center'>
                    <p>Loading services...</p>
                </section>
            ) : error ? (
                <section className='py-20 text-center'>
                    <p>Unable to load services. Please try again later.</p>
                </section>
                ) : services.length === 0 ? (
                    <section className='py-20 text-center'>
                        <p>No services are currently available</p>
                    </section>
                ) : (
                    <ServicesGrid services={services}/>
                )}
        </>
    )
};

export default Services;