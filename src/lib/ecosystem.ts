import orange from "@/assets/partners/orange.svg.asset.json";
import cloudtalk from "@/assets/partners/cloudtalk.png.asset.json";
import aircall from "@/assets/partners/aircall.svg.asset.json";
import ringover from "@/assets/partners/ringover.png.asset.json";
import kavkom from "@/assets/partners/kavkom.png.asset.json";
import salesforce from "@/assets/partners/salesforce.svg.asset.json";
import hubspot from "@/assets/partners/hubspot.svg.asset.json";
import dynamics365 from "@/assets/partners/dynamics365.svg.asset.json";
import sap from "@/assets/partners/sap.svg.asset.json";
import oracle from "@/assets/partners/oracle.svg.asset.json";
import zoho from "@/assets/partners/zoho.svg.asset.json";
import odoo from "@/assets/partners/odoo.svg.asset.json";
import pipedrive from "@/assets/partners/pipedrive.png.asset.json";
import sage from "@/assets/partners/sage.svg.asset.json";
import zendesk from "@/assets/partners/zendesk.svg.asset.json";
import genesys from "@/assets/partners/genesys.png.asset.json";
import nice from "@/assets/partners/nice.png.asset.json";
import five9 from "@/assets/partners/five9.png.asset.json";
import talkdesk from "@/assets/partners/talkdesk.png.asset.json";
import amazonaws from "@/assets/partners/amazonaws.svg.asset.json";
import avaya from "@/assets/partners/avaya.png.asset.json";
import webex from "@/assets/partners/webex.svg.asset.json";
import eightByEight from "@/assets/partners/8x8.png.asset.json";
import ringcentral from "@/assets/partners/ringcentral.png.asset.json";
import twilio from "@/assets/partners/twilio.svg.asset.json";

export type EcosystemBrand = {
  name: string;
  logo: string;
  /** ISO country code of the company's origin, drawn by CountryFlag. */
  flag: string;
  country: string;
  description: string;
};

/** Strategic operator and telephony partnerships confirmed by Optiline Mada. */
export const strategicPartners: EcosystemBrand[] = [
  { name: "Orange", logo: orange.url, flag: "FR", country: "France", description: "One of the world's leading telecom operators: fibre, mobile and international connectivity." },
  { name: "CloudTalk", logo: cloudtalk.url, flag: "SK", country: "Slovakia", description: "Cloud call-center software with international numbers and CRM integrations." },
  { name: "Aircall", logo: aircall.url, flag: "FR", country: "France", description: "Cloud phone system for sales and support teams, connected to leading CRMs and helpdesks." },
  { name: "Ringover", logo: ringover.url, flag: "FR", country: "France", description: "Unified cloud telephony: calls, SMS, video and conversation analytics in one platform." },
  { name: "Kavkom", logo: kavkom.url, flag: "FR", country: "France", description: "Cloud telephony and call-center solution with dialer, call tracking and CRM connectors." },
];

/** Widely used CRM and ERP platforms client teams commonly ask us to work in. */
export const crmErpPlatforms: EcosystemBrand[] = [
  { name: "Salesforce", logo: salesforce.url, flag: "US", country: "United States", description: "The world's most widely used CRM for sales, service and marketing." },
  { name: "HubSpot", logo: hubspot.url, flag: "US", country: "United States", description: "All-in-one CRM platform for marketing, sales and customer service." },
  { name: "Microsoft Dynamics 365", logo: dynamics365.url, flag: "US", country: "United States", description: "Microsoft's suite of connected CRM and ERP business applications." },
  { name: "SAP", logo: sap.url, flag: "DE", country: "Germany", description: "Leading enterprise ERP for finance, supply chain and operations." },
  { name: "Oracle NetSuite", logo: oracle.url, flag: "US", country: "United States", description: "Cloud ERP covering accounting, inventory, orders and CRM." },
  { name: "Zoho", logo: zoho.url, flag: "IN", country: "India", description: "CRM and suite of business apps for growing companies." },
  { name: "Odoo", logo: odoo.url, flag: "BE", country: "Belgium", description: "Open-source suite of integrated ERP and CRM business apps." },
  { name: "Pipedrive", logo: pipedrive.url, flag: "EE", country: "Estonia", description: "Sales-focused CRM built around visual deal pipelines." },
  { name: "Sage", logo: sage.url, flag: "GB", country: "United Kingdom", description: "Accounting, payroll and ERP software for small and mid-sized businesses." },
  { name: "Zendesk", logo: zendesk.url, flag: "US", country: "United States", description: "Customer service platform for ticketing, chat and help centers." },
];

/** Leading contact-center software used worldwide. */
export const contactCenterPlatforms: EcosystemBrand[] = [
  { name: "Genesys", logo: genesys.url, flag: "US", country: "United States", description: "Cloud contact-center platform orchestrating voice and digital customer journeys." },
  { name: "NICE CXone", logo: nice.url, flag: "IL", country: "Israel", description: "Enterprise cloud contact center with workforce optimisation and analytics." },
  { name: "Five9", logo: five9.url, flag: "US", country: "United States", description: "Cloud contact-center software with predictive dialer and AI assistance." },
  { name: "Talkdesk", logo: talkdesk.url, flag: "US", country: "United States", description: "AI-driven cloud contact center for customer service teams." },
  { name: "Amazon Connect", logo: amazonaws.url, flag: "US", country: "United States", description: "Pay-as-you-go cloud contact center from Amazon Web Services." },
  { name: "Avaya", logo: avaya.url, flag: "US", country: "United States", description: "Long-established provider of enterprise contact-center and communications systems." },
  { name: "Webex Contact Center", logo: webex.url, flag: "US", country: "United States", description: "Cisco's cloud contact center, integrated with Webex collaboration." },
  { name: "8x8", logo: eightByEight.url, flag: "US", country: "United States", description: "Unified platform combining contact center, voice, video and chat." },
  { name: "RingCentral", logo: ringcentral.url, flag: "US", country: "United States", description: "Cloud communications and contact center for distributed teams." },
  { name: "Twilio Flex", logo: twilio.url, flag: "US", country: "United States", description: "Programmable, fully customisable cloud contact-center platform." },
];
