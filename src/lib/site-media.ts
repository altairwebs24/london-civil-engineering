const publicMediaBase = `${import.meta.env["VITE_SUPABASE_URL"].replace(/\/+$/, "")}/storage/v1/object/public/london-group-media`;

export const siteMedia = {
  constructionSite: `${publicMediaBase}/construction-site.jpg`,
  drainageInspection: `${publicMediaBase}/drainage-inspection.jpg`,
  buildingConstruction: `${publicMediaBase}/building-construction.jpg`,
  engineeringPlans: `${publicMediaBase}/engineering-plans.jpg`,
  planningMeeting: `${publicMediaBase}/planning-meeting.jpg`,
  siteConsultation: `${publicMediaBase}/site-consultation.jpg`,
  stormwaterDrainage: `${publicMediaBase}/stormwater-drainage.jpg`,
  stormwaterPipeline: `${publicMediaBase}/stormwater-pipeline.jpg`,
  technicalDrawing: `${publicMediaBase}/technical-drawing.jpg`,
  heroVideo: `${publicMediaBase}/hero-workspace.mp4`,
};

export const companyAddress = "25 Burdwan Rd, Merewent, Bluff, 4052, South Africa";
export const whatsappUrl = "https://wa.me/27766889366";
export const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(companyAddress)}`;