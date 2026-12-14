import orange from "@/assets/partners/orange-full.svg.asset.json";
import cloudtalk from "@/assets/partners/cloudtalk-full.svg.asset.json";
import aircall from "@/assets/partners/aircall-full.svg.asset.json";
import ringover from "@/assets/partners/ringover-full.svg.asset.json";
import kavkom from "@/assets/partners/kavkom-full.svg.asset.json";

export type EcosystemBrand = {
  name: string;
  logo: string;
  description: string;
};

/** Strategic operator and telephony partnerships confirmed by Optiline Mada. */
export const strategicPartners: EcosystemBrand[] = [
  { name: "Orange", logo: orange.url, description: "One of the world's leading telecom operators: fibre, mobile and international connectivity." },
  { name: "CloudTalk", logo: cloudtalk.url, description: "Cloud call-center software with international numbers and CRM integrations." },
  { name: "Aircall", logo: aircall.url, description: "Cloud phone system for sales and support teams, connected to leading CRMs and helpdesks." },
  { name: "Ringover", logo: ringover.url, description: "Unified cloud telephony: calls, SMS, video and conversation analytics in one platform." },
  { name: "Kavkom", logo: kavkom.url, description: "Cloud telephony and call-center solution with dialer, call tracking and CRM connectors." },
];
