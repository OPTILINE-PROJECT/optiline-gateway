import orange from "@/assets/partners/orange-full.svg.asset.json";
import cloudtalk from "@/assets/partners/cloudtalk-full.svg.asset.json";
import aircall from "@/assets/partners/aircall-full.svg.asset.json";
import ringover from "@/assets/partners/ringover-full.svg.asset.json";
import kavkom from "@/assets/partners/kavkom-full.svg.asset.json";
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

/** Widely used CRM and ERP platforms client teams commonly ask us to work in. */
export const crmErpPlatforms: EcosystemBrand[] = [
  { name: "Salesforce", logo: salesforce.url, description: "The world's most widely used CRM for sales, service and marketing." },
  { name: "HubSpot", logo: hubspot.url, description: "All-in-one CRM platform for marketing, sales and customer service." },
  { name: "Microsoft Dynamics 365", logo: dynamics365.url, description: "Microsoft's suite of connected CRM and ERP business applications." },
  { name: "SAP", logo: sap.url, description: "Leading enterprise ERP for finance, supply chain and operations." },
  { name: "Oracle NetSuite", logo: oracle.url, description: "Cloud ERP covering accounting, inventory, orders and CRM." },
  { name: "Zoho", logo: zoho.url, description: "CRM and suite of business apps for growing companies." },
  { name: "Odoo", logo: odoo.url, description: "Open-source suite of integrated ERP and CRM business apps." },
  { name: "Pipedrive", logo: pipedrive.url, description: "Sales-focused CRM built around visual deal pipelines." },
  { name: "Sage", logo: sage.url, description: "Accounting, payroll and ERP software for small and mid-sized businesses." },
  { name: "Zendesk", logo: zendesk.url, description: "Customer service platform for ticketing, chat and help centers." },
];

/** Leading contact-center software used worldwide. */
export const contactCenterPlatforms: EcosystemBrand[] = [
  { name: "Genesys", logo: genesys.url, description: "Cloud contact-center platform orchestrating voice and digital customer journeys." },
  { name: "NICE CXone", logo: nice.url, description: "Enterprise cloud contact center with workforce optimisation and analytics." },
  { name: "Five9", logo: five9.url, description: "Cloud contact-center software with predictive dialer and AI assistance." },
  { name: "Talkdesk", logo: talkdesk.url, description: "AI-driven cloud contact center for customer service teams." },
  { name: "Amazon Connect", logo: amazonaws.url, description: "Pay-as-you-go cloud contact center from Amazon Web Services." },
  { name: "Avaya", logo: avaya.url, description: "Long-established provider of enterprise contact-center and communications systems." },
  { name: "Webex Contact Center", logo: webex.url, description: "Cisco's cloud contact center, integrated with Webex collaboration." },
  { name: "8x8", logo: eightByEight.url, description: "Unified platform combining contact center, voice, video and chat." },
  { name: "RingCentral", logo: ringcentral.url, description: "Cloud communications and contact center for distributed teams." },
  { name: "Twilio Flex", logo: twilio.url, description: "Programmable, fully customisable cloud contact-center platform." },
];
