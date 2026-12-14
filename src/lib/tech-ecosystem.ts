// Central register of the technology ecosystem shown on the homepage banners.
// One entry per reference: edit names, countries, links and partnership status here.

const pointers = import.meta.glob<{ url: string }>("../assets/{ecosystem,partners}/*.asset.json", {
  eager: true,
  import: "default",
});

function asset(path: string): string {
  const pointer = pointers[`../assets/${path}.asset.json`];
  if (!pointer) throw new Error(`Missing ecosystem logo: ${path}`);
  return pointer.url;
}

export type TechCategory = "telecom" | "crm-erp" | "contact-center";

/**
 * official-partner: partnership confirmed by Optiline Mada (shows the "Official partner" mention).
 * mastered: technology our teams operate daily. compatible: tool teams can work in.
 * reference: recognised market reference, no claim of use or partnership.
 */
export type TechStatus = "official-partner" | "mastered" | "compatible" | "reference";

export type TechReference = {
  name: string;
  logo: string;
  /** ISO 3166-1 alpha-2 code of the country of origin; drives the flag. */
  country: string;
  website: string;
  category: TechCategory;
  status: TechStatus;
  /** Shown first with a highlighted card. */
  featured?: boolean;
};

export const countryNames: Record<string, string> = {
  AE: "United Arab Emirates", AU: "Australia", BE: "Belgium", CA: "Canada", CH: "Switzerland", CN: "China",
  CY: "Cyprus", DE: "Germany", EE: "Estonia", ES: "Spain", FR: "France", GB: "United Kingdom", HR: "Croatia",
  IE: "Ireland", IL: "Israel", IN: "India", IT: "Italy", JP: "Japan", MG: "Madagascar", NL: "Netherlands",
  NO: "Norway", RU: "Russia", SA: "Saudi Arabia", SE: "Sweden", SG: "Singapore", SK: "Slovakia",
  TR: "Türkiye", US: "United States", ZA: "South Africa",
};

export const telecomOperators: TechReference[] = [
  { name: "Orange Business", logo: asset("partners/orange.svg"), country: "FR", website: "https://www.orange-business.com", category: "telecom", status: "official-partner" },
  { name: "SFR Business", logo: asset("ecosystem/sfrbusiness-fr.png"), country: "FR", website: "https://www.sfrbusiness.fr", category: "telecom", status: "reference" },
  { name: "Bouygues Telecom Business", logo: asset("ecosystem/bouyguestelecom-entreprises-fr.png"), country: "FR", website: "https://www.bouyguestelecom-entreprises.fr", category: "telecom", status: "reference" },
  { name: "OVHcloud Telecom", logo: asset("ecosystem/ovhcloud-com.png"), country: "FR", website: "https://www.ovhcloud.com", category: "telecom", status: "reference" },
  { name: "Sewan", logo: asset("ecosystem/sewan-fr.png"), country: "FR", website: "https://www.sewan.fr", category: "telecom", status: "reference" },
  { name: "Alphalink", logo: asset("ecosystem/alphalink-fr.png"), country: "FR", website: "https://www.alphalink.fr", category: "telecom", status: "reference" },
  { name: "Keyyo", logo: asset("ecosystem/keyyo-com.png"), country: "FR", website: "https://www.keyyo.com", category: "telecom", status: "reference" },
  { name: "Vodafone Business", logo: asset("ecosystem/vodafone-com.svg"), country: "GB", website: "https://www.vodafone.com", category: "telecom", status: "reference" },
  { name: "BT Business", logo: asset("ecosystem/business-bt-com.png"), country: "GB", website: "https://business.bt.com", category: "telecom", status: "reference" },
  { name: "Gamma Communications", logo: asset("ecosystem/gammagroup-co.png"), country: "GB", website: "https://www.gammagroup.co", category: "telecom", status: "reference" },
  { name: "Deutsche Telekom", logo: asset("ecosystem/telekom-com.png"), country: "DE", website: "https://www.telekom.com", category: "telecom", status: "reference" },
  { name: "sipgate", logo: asset("ecosystem/sipgate-de.png"), country: "DE", website: "https://www.sipgate.de", category: "telecom", status: "reference" },
  { name: "Telefónica", logo: asset("ecosystem/telefonica-com.png"), country: "ES", website: "https://www.telefonica.com", category: "telecom", status: "reference" },
  { name: "TIM Enterprise", logo: asset("ecosystem/timenterprise-it.png"), country: "IT", website: "https://www.timenterprise.it", category: "telecom", status: "reference" },
  { name: "Proximus", logo: asset("ecosystem/proximus-be.png"), country: "BE", website: "https://www.proximus.be", category: "telecom", status: "reference" },
  { name: "BICS", logo: asset("ecosystem/bics-com.png"), country: "BE", website: "https://www.bics.com", category: "telecom", status: "reference" },
  { name: "Swisscom", logo: asset("ecosystem/swisscom-ch.png"), country: "CH", website: "https://www.swisscom.ch", category: "telecom", status: "reference" },
  { name: "KPN", logo: asset("ecosystem/kpn-com.png"), country: "NL", website: "https://www.kpn.com", category: "telecom", status: "reference" },
  { name: "Telia", logo: asset("ecosystem/teliacompany-com.png"), country: "SE", website: "https://www.teliacompany.com", category: "telecom", status: "reference" },
  { name: "Telenor", logo: asset("ecosystem/telenor-com.png"), country: "NO", website: "https://www.telenor.com", category: "telecom", status: "reference" },
  { name: "AT&T Business", logo: asset("ecosystem/business-att-com.png"), country: "US", website: "https://business.att.com", category: "telecom", status: "reference" },
  { name: "Verizon Business", logo: asset("ecosystem/verizon-com.svg"), country: "US", website: "https://www.verizon.com", category: "telecom", status: "reference" },
  { name: "Lumen Technologies", logo: asset("ecosystem/lumen-com.svg"), country: "US", website: "https://www.lumen.com", category: "telecom", status: "reference" },
  { name: "Bell Business", logo: asset("ecosystem/business-bell-ca.svg"), country: "CA", website: "https://business.bell.ca", category: "telecom", status: "reference" },
  { name: "TELUS Business", logo: asset("ecosystem/telus-com.png"), country: "CA", website: "https://www.telus.com", category: "telecom", status: "reference" },
  { name: "Bandwidth", logo: asset("ecosystem/bandwidth-com.png"), country: "US", website: "https://www.bandwidth.com", category: "telecom", status: "reference" },
  { name: "Telnyx", logo: asset("ecosystem/telnyx-com.png"), country: "US", website: "https://www.telnyx.com", category: "telecom", status: "reference" },
  { name: "Twilio", logo: asset("ecosystem/twilio-com.png"), country: "US", website: "https://www.twilio.com", category: "telecom", status: "reference" },
  { name: "Sinch", logo: asset("ecosystem/sinch-com.png"), country: "SE", website: "https://www.sinch.com", category: "telecom", status: "reference" },
  { name: "Infobip", logo: asset("ecosystem/infobip-com.png"), country: "HR", website: "https://www.infobip.com", category: "telecom", status: "reference" },
  { name: "Bird", logo: asset("ecosystem/bird-com.png"), country: "NL", website: "https://www.bird.com", category: "telecom", status: "reference" },
  { name: "Vonage", logo: asset("ecosystem/vonage-com.png"), country: "US", website: "https://www.vonage.com", category: "telecom", status: "reference" },
  { name: "Plivo", logo: asset("ecosystem/plivo-com.png"), country: "US", website: "https://www.plivo.com", category: "telecom", status: "reference" },
  { name: "SignalWire", logo: asset("ecosystem/signalwire-com.png"), country: "US", website: "https://www.signalwire.com", category: "telecom", status: "reference" },
  { name: "IntelePeer", logo: asset("ecosystem/intelepeer-ai.png"), country: "US", website: "https://www.intelepeer.ai", category: "telecom", status: "reference" },
  { name: "IDT", logo: asset("ecosystem/idt-net.png"), country: "US", website: "https://www.idt.net", category: "telecom", status: "reference" },
  { name: "DIDWW", logo: asset("ecosystem/didww-com.png"), country: "IE", website: "https://www.didww.com", category: "telecom", status: "reference" },
  { name: "Tata Communications", logo: asset("ecosystem/tatacommunications-com.svg"), country: "IN", website: "https://www.tatacommunications.com", category: "telecom", status: "reference" },
  { name: "Airtel Business", logo: asset("ecosystem/airtel-in.svg"), country: "IN", website: "https://www.airtel.in", category: "telecom", status: "reference" },
  { name: "JioBusiness", logo: asset("ecosystem/jio-com.svg"), country: "IN", website: "https://www.jio.com", category: "telecom", status: "reference" },
  { name: "NTT", logo: asset("ecosystem/global-ntt.png"), country: "JP", website: "https://www.global.ntt", category: "telecom", status: "reference" },
  { name: "KDDI", logo: asset("ecosystem/kddi-com.png"), country: "JP", website: "https://www.kddi.com", category: "telecom", status: "reference" },
  { name: "Singtel", logo: asset("ecosystem/singtel-com.svg"), country: "SG", website: "https://www.singtel.com", category: "telecom", status: "reference" },
  { name: "Telstra", logo: asset("ecosystem/telstra-com-au.png"), country: "AU", website: "https://telstra.com.au", category: "telecom", status: "reference" },
  { name: "e& enterprise", logo: asset("ecosystem/eand-com.png"), country: "AE", website: "https://www.eand.com", category: "telecom", status: "reference" },
  { name: "du Business", logo: asset("ecosystem/du-ae.png"), country: "AE", website: "https://www.du.ae", category: "telecom", status: "reference" },
  { name: "stc Business", logo: asset("ecosystem/stc-com-sa.png"), country: "SA", website: "https://stc.com.sa", category: "telecom", status: "reference" },
  { name: "MTN Business", logo: asset("ecosystem/mtn-com.png"), country: "ZA", website: "https://www.mtn.com", category: "telecom", status: "reference" },
  { name: "Yas Madagascar", logo: asset("ecosystem/yas-mg.png"), country: "MG", website: "https://www.yas.mg", category: "telecom", status: "reference" },
  { name: "Airtel Madagascar", logo: asset("ecosystem/airtel-mg.svg"), country: "MG", website: "https://www.airtel.mg", category: "telecom", status: "reference" },
];

export const crmErpReferences: TechReference[] = [
  { name: "HeroesOne.io", logo: asset("ecosystem/heroesone.webp"), country: "FR", website: "https://heroesone.io", category: "crm-erp", status: "reference", featured: true },
  { name: "Salesforce", logo: asset("partners/salesforce.svg"), country: "US", website: "https://www.salesforce.com", category: "crm-erp", status: "compatible" },
  { name: "HubSpot", logo: asset("ecosystem/hubspot-com.png"), country: "US", website: "https://www.hubspot.com", category: "crm-erp", status: "compatible" },
  { name: "Microsoft Dynamics 365", logo: asset("ecosystem/dynamics-microsoft-com.png"), country: "US", website: "https://dynamics.microsoft.com", category: "crm-erp", status: "compatible" },
  { name: "SAP", logo: asset("ecosystem/sap-com.png"), country: "DE", website: "https://www.sap.com", category: "crm-erp", status: "compatible" },
  { name: "Oracle Fusion Cloud", logo: asset("partners/oracle.svg"), country: "US", website: "https://www.oracle.com", category: "crm-erp", status: "reference" },
  { name: "Oracle NetSuite", logo: asset("partners/oracle.svg"), country: "US", website: "https://www.netsuite.com", category: "crm-erp", status: "compatible" },
  { name: "Odoo", logo: asset("partners/odoo.svg"), country: "BE", website: "https://www.odoo.com", category: "crm-erp", status: "compatible" },
  { name: "Zoho", logo: asset("partners/zoho.svg"), country: "IN", website: "https://www.zoho.com", category: "crm-erp", status: "compatible" },
  { name: "Pipedrive", logo: asset("ecosystem/pipedrive-com.png"), country: "EE", website: "https://www.pipedrive.com", category: "crm-erp", status: "compatible" },
  { name: "Sage", logo: asset("ecosystem/sage-com.png"), country: "GB", website: "https://www.sage.com", category: "crm-erp", status: "compatible" },
  { name: "Freshsales", logo: asset("ecosystem/freshworks-com.png"), country: "IN", website: "https://www.freshworks.com", category: "crm-erp", status: "reference" },
  { name: "Zendesk", logo: asset("ecosystem/zendesk-com.png"), country: "US", website: "https://www.zendesk.com", category: "crm-erp", status: "compatible" },
  { name: "monday CRM", logo: asset("ecosystem/monday-com.png"), country: "IL", website: "https://www.monday.com", category: "crm-erp", status: "reference" },
  { name: "ServiceNow", logo: asset("ecosystem/servicenow-com.png"), country: "US", website: "https://www.servicenow.com", category: "crm-erp", status: "reference" },
  { name: "Workday", logo: asset("ecosystem/workday-com.svg"), country: "US", website: "https://www.workday.com", category: "crm-erp", status: "reference" },
  { name: "Infor", logo: asset("ecosystem/infor-com.png"), country: "US", website: "https://www.infor.com", category: "crm-erp", status: "reference" },
  { name: "IFS", logo: asset("ecosystem/ifs-com.png"), country: "SE", website: "https://www.ifs.com", category: "crm-erp", status: "reference" },
  { name: "Epicor", logo: asset("ecosystem/epicor-com.png"), country: "US", website: "https://www.epicor.com", category: "crm-erp", status: "reference" },
  { name: "Acumatica", logo: asset("ecosystem/acumatica-com.png"), country: "US", website: "https://www.acumatica.com", category: "crm-erp", status: "reference" },
  { name: "QAD", logo: asset("ecosystem/qad-com.png"), country: "US", website: "https://www.qad.com", category: "crm-erp", status: "reference" },
  { name: "Unit4", logo: asset("ecosystem/unit4-com.png"), country: "NL", website: "https://www.unit4.com", category: "crm-erp", status: "reference" },
  { name: "Deltek", logo: asset("ecosystem/deltek-com.png"), country: "US", website: "https://www.deltek.com", category: "crm-erp", status: "reference" },
  { name: "Adobe Experience Cloud", logo: asset("ecosystem/business-adobe-com.png"), country: "US", website: "https://business.adobe.com", category: "crm-erp", status: "reference" },
  { name: "Pega", logo: asset("ecosystem/pega-com.png"), country: "US", website: "https://www.pega.com", category: "crm-erp", status: "reference" },
  { name: "Creatio", logo: asset("ecosystem/creatio-com.svg"), country: "US", website: "https://www.creatio.com", category: "crm-erp", status: "reference" },
  { name: "SugarCRM", logo: asset("ecosystem/sugarcrm-com.png"), country: "US", website: "https://www.sugarcrm.com", category: "crm-erp", status: "reference" },
  { name: "Insightly", logo: asset("ecosystem/insightly-com.png"), country: "US", website: "https://www.insightly.com", category: "crm-erp", status: "reference" },
  { name: "Close", logo: asset("ecosystem/close-com.png"), country: "US", website: "https://www.close.com", category: "crm-erp", status: "reference" },
  { name: "Keap", logo: asset("ecosystem/keap-com.png"), country: "US", website: "https://www.keap.com", category: "crm-erp", status: "reference" },
  { name: "Capsule CRM", logo: asset("ecosystem/capsulecrm-com.png"), country: "GB", website: "https://www.capsulecrm.com", category: "crm-erp", status: "reference" },
  { name: "Copper", logo: asset("ecosystem/copper-com.png"), country: "US", website: "https://www.copper.com", category: "crm-erp", status: "reference" },
  { name: "Nutshell", logo: asset("ecosystem/nutshell-com.png"), country: "US", website: "https://www.nutshell.com", category: "crm-erp", status: "reference" },
  { name: "Salesmate", logo: asset("ecosystem/salesmate-io.png"), country: "US", website: "https://www.salesmate.io", category: "crm-erp", status: "reference" },
  { name: "HighLevel", logo: asset("ecosystem/gohighlevel-com.png"), country: "US", website: "https://www.gohighlevel.com", category: "crm-erp", status: "reference" },
  { name: "ActiveCampaign", logo: asset("ecosystem/activecampaign-com.png"), country: "US", website: "https://www.activecampaign.com", category: "crm-erp", status: "reference" },
  { name: "Sellsy", logo: asset("ecosystem/sellsy-com.png"), country: "FR", website: "https://www.sellsy.com", category: "crm-erp", status: "reference" },
  { name: "Axonaut", logo: asset("ecosystem/axonaut-com.png"), country: "FR", website: "https://www.axonaut.com", category: "crm-erp", status: "reference" },
  { name: "EBP", logo: asset("ecosystem/ebp-com.png"), country: "FR", website: "https://www.ebp.com", category: "crm-erp", status: "reference" },
  { name: "Cegid", logo: asset("ecosystem/cegid-com.png"), country: "FR", website: "https://www.cegid.com", category: "crm-erp", status: "reference" },
  { name: "Divalto", logo: asset("ecosystem/divalto-com.png"), country: "FR", website: "https://www.divalto.com", category: "crm-erp", status: "reference" },
  { name: "Efficy", logo: asset("ecosystem/efficy-com.svg"), country: "BE", website: "https://www.efficy.com", category: "crm-erp", status: "reference" },
  { name: "Dolibarr", logo: asset("ecosystem/dolibarr-org.png"), country: "FR", website: "https://www.dolibarr.org", category: "crm-erp", status: "reference" },
  { name: "ERPNext", logo: asset("ecosystem/erpnext-com.svg"), country: "IN", website: "https://www.erpnext.com", category: "crm-erp", status: "reference" },
  { name: "Axelor", logo: asset("ecosystem/axelor-com.png"), country: "FR", website: "https://www.axelor.com", category: "crm-erp", status: "reference" },
  { name: "Vtiger", logo: asset("ecosystem/vtiger-com.png"), country: "IN", website: "https://www.vtiger.com", category: "crm-erp", status: "reference" },
  { name: "Bitrix24", logo: asset("ecosystem/bitrix24-com.png"), country: "RU", website: "https://www.bitrix24.com", category: "crm-erp", status: "reference" },
  { name: "Priority Software", logo: asset("ecosystem/priority-software-com.png"), country: "IL", website: "https://www.priority-software.com", category: "crm-erp", status: "reference" },
  { name: "Kingdee", logo: asset("ecosystem/kingdee-com.png"), country: "CN", website: "https://www.kingdee.com", category: "crm-erp", status: "reference" },
  { name: "Yonyou", logo: asset("ecosystem/yonyou-com.png"), country: "CN", website: "https://www.yonyou.com", category: "crm-erp", status: "reference" },
];

export const contactCenterReferences: TechReference[] = [
  { name: "HeroesOne.io", logo: asset("ecosystem/heroesone.webp"), country: "FR", website: "https://heroesone.io", category: "contact-center", status: "reference", featured: true },
  { name: "Ringover", logo: asset("ecosystem/ringover-com.png"), country: "FR", website: "https://www.ringover.com", category: "contact-center", status: "official-partner" },
  { name: "Aircall", logo: asset("ecosystem/aircall-io.png"), country: "FR", website: "https://www.aircall.io", category: "contact-center", status: "official-partner" },
  { name: "CloudTalk", logo: asset("ecosystem/cloudtalk-io.png"), country: "SK", website: "https://www.cloudtalk.io", category: "contact-center", status: "official-partner" },
  { name: "Genesys", logo: asset("ecosystem/genesys-com.png"), country: "US", website: "https://www.genesys.com", category: "contact-center", status: "compatible" },
  { name: "NiCE CXone", logo: asset("ecosystem/nice-com.png"), country: "IL", website: "https://www.nice.com", category: "contact-center", status: "compatible" },
  { name: "Five9", logo: asset("partners/five9.png"), country: "US", website: "https://www.five9.com", category: "contact-center", status: "compatible" },
  { name: "Talkdesk", logo: asset("ecosystem/talkdesk-com.png"), country: "US", website: "https://www.talkdesk.com", category: "contact-center", status: "compatible" },
  { name: "Amazon Connect", logo: asset("ecosystem/aws-amazon-com.png"), country: "US", website: "https://aws.amazon.com/connect", category: "contact-center", status: "compatible" },
  { name: "Cisco Webex Contact Center", logo: asset("ecosystem/webex-com.png"), country: "US", website: "https://www.webex.com", category: "contact-center", status: "compatible" },
  { name: "Avaya", logo: asset("partners/avaya.png"), country: "US", website: "https://www.avaya.com", category: "contact-center", status: "compatible" },
  { name: "RingCentral", logo: asset("partners/ringcentral.png"), country: "US", website: "https://www.ringcentral.com", category: "contact-center", status: "compatible" },
  { name: "8x8", logo: asset("ecosystem/8x8-com.png"), country: "US", website: "https://www.8x8.com", category: "contact-center", status: "compatible" },
  { name: "Dialpad", logo: asset("ecosystem/dialpad-com.png"), country: "US", website: "https://www.dialpad.com", category: "contact-center", status: "reference" },
  { name: "Twilio Flex", logo: asset("ecosystem/twilio-com.png"), country: "US", website: "https://twilio.com/flex", category: "contact-center", status: "compatible" },
  { name: "Vonage Contact Center", logo: asset("ecosystem/vonage-com.png"), country: "US", website: "https://www.vonage.com", category: "contact-center", status: "reference" },
  { name: "Google Cloud CCaaS", logo: asset("ecosystem/cloud-google-com.png"), country: "US", website: "https://cloud.google.com/solutions/contact-center-ai-platform", category: "contact-center", status: "reference" },
  { name: "Microsoft Dynamics 365 Contact Center", logo: asset("ecosystem/microsoft-com.png"), country: "US", website: "https://microsoft.com/dynamics-365/products/contact-center", category: "contact-center", status: "reference" },
  { name: "Salesforce Service Cloud", logo: asset("partners/salesforce.svg"), country: "US", website: "https://salesforce.com/service", category: "contact-center", status: "reference" },
  { name: "Zendesk Talk", logo: asset("ecosystem/zendesk-com.png"), country: "US", website: "https://zendesk.com/service/voice", category: "contact-center", status: "reference" },
  { name: "Freshcaller", logo: asset("ecosystem/freshworks-com.png"), country: "IN", website: "https://freshworks.com/freshcaller-cloud-pbx", category: "contact-center", status: "reference" },
  { name: "Vocalcom", logo: asset("ecosystem/vocalcom-com.png"), country: "FR", website: "https://www.vocalcom.com", category: "contact-center", status: "reference" },
  { name: "Odigo", logo: asset("ecosystem/odigo-com.png"), country: "FR", website: "https://www.odigo.com", category: "contact-center", status: "reference" },
  { name: "Diabolocom", logo: asset("ecosystem/diabolocom-com.png"), country: "FR", website: "https://www.diabolocom.com", category: "contact-center", status: "reference" },
  { name: "Axialys", logo: asset("ecosystem/axialys-com.png"), country: "FR", website: "https://www.axialys.com", category: "contact-center", status: "reference" },
  { name: "Content Guru", logo: asset("ecosystem/contentguru-com.png"), country: "GB", website: "https://www.contentguru.com", category: "contact-center", status: "reference" },
  { name: "Puzzel", logo: asset("ecosystem/puzzel-com.png"), country: "NO", website: "https://www.puzzel.com", category: "contact-center", status: "reference" },
  { name: "Bright Pattern", logo: asset("ecosystem/brightpattern-com.png"), country: "US", website: "https://www.brightpattern.com", category: "contact-center", status: "reference" },
  { name: "Alvaria", logo: asset("ecosystem/alvaria-com.png"), country: "US", website: "https://www.alvaria.com", category: "contact-center", status: "reference" },
  { name: "UJET", logo: asset("ecosystem/ujet-cx.png"), country: "US", website: "https://www.ujet.cx", category: "contact-center", status: "reference" },
  { name: "Intermedia", logo: asset("ecosystem/intermedia-com.png"), country: "US", website: "https://www.intermedia.com", category: "contact-center", status: "reference" },
  { name: "Evolve IP", logo: asset("ecosystem/evolveip-net.png"), country: "US", website: "https://www.evolveip.net", category: "contact-center", status: "reference" },
  { name: "Nextiva", logo: asset("ecosystem/nextiva-com.png"), country: "US", website: "https://www.nextiva.com", category: "contact-center", status: "reference" },
  { name: "GoTo Contact Center", logo: asset("ecosystem/goto-com.svg"), country: "US", website: "https://www.goto.com", category: "contact-center", status: "reference" },
  { name: "Enghouse Interactive", logo: asset("ecosystem/enghouseinteractive-com.png"), country: "CA", website: "https://www.enghouseinteractive.com", category: "contact-center", status: "reference" },
  { name: "3CX", logo: asset("ecosystem/3cx-com.png"), country: "CY", website: "https://www.3cx.com", category: "contact-center", status: "reference" },
  { name: "VICIdial", logo: asset("ecosystem/vicidial-com.png"), country: "US", website: "https://www.vicidial.com", category: "contact-center", status: "reference" },
  { name: "QueueMetrics", logo: asset("ecosystem/queuemetrics-com.png"), country: "CH", website: "https://www.queuemetrics.com", category: "contact-center", status: "reference" },
  { name: "Convoso", logo: asset("ecosystem/convoso-com.png"), country: "US", website: "https://www.convoso.com", category: "contact-center", status: "reference" },
  { name: "PhoneBurner", logo: asset("ecosystem/phoneburner-com.png"), country: "US", website: "https://www.phoneburner.com", category: "contact-center", status: "reference" },
  { name: "CallTools", logo: asset("ecosystem/calltools-com.png"), country: "US", website: "https://www.calltools.com", category: "contact-center", status: "reference" },
  { name: "JustCall", logo: asset("ecosystem/justcall-io.png"), country: "US", website: "https://www.justcall.io", category: "contact-center", status: "reference" },
  { name: "Exotel", logo: asset("ecosystem/exotel-com.png"), country: "IN", website: "https://www.exotel.com", category: "contact-center", status: "reference" },
  { name: "Ozonetel", logo: asset("ecosystem/ozonetel-com.png"), country: "IN", website: "https://www.ozonetel.com", category: "contact-center", status: "reference" },
  { name: "Ameyo", logo: asset("ecosystem/ameyo-com.png"), country: "IN", website: "https://www.ameyo.com", category: "contact-center", status: "reference" },
  { name: "C-Zentrix", logo: asset("ecosystem/c-zentrix-com.png"), country: "IN", website: "https://www.c-zentrix.com", category: "contact-center", status: "reference" },
  { name: "Call Center Studio", logo: asset("ecosystem/callcenterstudio-com.png"), country: "TR", website: "https://www.callcenterstudio.com", category: "contact-center", status: "reference" },
  { name: "MaxContact", logo: asset("ecosystem/maxcontact-com.png"), country: "GB", website: "https://www.maxcontact.com", category: "contact-center", status: "reference" },
  { name: "Noetica", logo: asset("ecosystem/noetica-com.png"), country: "GB", website: "https://www.noetica.com", category: "contact-center", status: "reference" },
  { name: "Sprinklr Service", logo: asset("ecosystem/sprinklr-com.png"), country: "US", website: "https://www.sprinklr.com", category: "contact-center", status: "reference" },
];
