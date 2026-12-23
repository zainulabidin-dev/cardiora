import Hero from '../components/Hero.jsx';
import ServicesSection from '../sections/ServicesSection.jsx';
import DoctorsSection from '../sections/DoctorsSection.jsx';
import AppointmentSection from '../sections/AppointmentSection.jsx';
import ArticlesSection from '../sections/ArticlesSection.jsx';
import FaqSection from '../sections/FaqSection.jsx';
import ContactSection from '../sections/ContactSection.jsx';

export default function HomeView({
  data,
  preselectedServiceId,
  onRequestService,
  onOpenArticle,
  requests,
  onSaveRequest,
  onClearRequests,
  storageError,
}) {
  return (
    <>
      <Hero />
      <ServicesSection services={data.services} onRequest={onRequestService} />
      <DoctorsSection doctors={data.doctors} />
      <AppointmentSection
        services={data.services}
        doctors={data.doctors}
        preselectedServiceId={preselectedServiceId}
        requests={requests}
        onSave={onSaveRequest}
        onClear={onClearRequests}
        storageError={storageError}
      />
      <ArticlesSection articles={data.articles} onOpen={onOpenArticle} />
      <FaqSection faqs={data.faqs} />
      <ContactSection />
    </>
  );
}
