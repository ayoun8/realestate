// Each short answer was reviewed against the cited passage. The verifier must
// find the passage on the publisher's live page before releasing the answer.
const nar = 'https://www.nar.realtor/the-facts/';
const cfpb = 'https://www.consumerfinance.gov/owning-a-home/';
export const claims = {
  first: {
    text: 'You can start without knowing anyone who is buying. Ask your broker to arrange open houses you can host for agents in your office, then follow up with visitors who ask you to.',
    label:'Agent experience · RISMedia', guide:0,
    url:'https://www.rismedia.com/2020/01/08/conversions-luxury-open-houses/',
    passage:'helped me arrange to hold open houses'
  },
  host: {
    text:'Ask a listing agent in your office if you can help host their next open house.',
    label:'Agent suggestion · BiggerPockets', guide:4,
    url:'https://www.biggerpockets.com/forums/21/topics/1100063-how-to-network-as-new-agent',
    passage:'offer to run their open houses'
  },
  follow: {
    text:'If the visitor agreed to hear from you, send a brief thank-you and answer the question they asked. One agent followed with a text, then a thank-you note, then a personal message.',
    label:'Agent experience · RISMedia', guide:5,
    url:'https://www.rismedia.com/2025/05/12/agent-attempts-100-open-houses-in-100-days-in-rookie-rat-race/',
    passage:'he would first send a text, then a thank-you note'
  },
  korean: {
    text:'If you work in Georgia, ask the Korean American Chamber of Commerce of Georgia whether you can attend an event or offer a bilingual homebuyer session.',
    label:'Community contact · Georgia Korean chamber', guide:16,url:'https://kaccga.org/',
    passage:'조지아한인상공회의소'
  },
  comps:{
    text:'Comps are similar homes that recently sold nearby. Use them as a starting point when discussing a listing price.',
    label:'Source · National Association of REALTORS®',guide:10,url:nar+'consumer-guide-what-goes-into-pricing-your-home',
    passage:'similar properties that have recently sold in the same area'
  },
  offers:{
    text:'Compare the price, financing, contingencies, deposit, and closing date side by side. Ask the seller which terms matter most.',
    label:'Source · National Association of REALTORS®',guide:12,url:nar+'consumer-guide-navigating-multiple-offers',
    passage:'financial terms, contingencies, closing timeline'
  },
  mortgage:{
    text:'Preapproval means a lender is tentatively willing to lend up to a stated amount. Final approval still depends on the lender’s review.',
    label:'Source · Consumer Financial Protection Bureau',guide:7,url:cfpb+'explore/get-a-preapproval-letter/',
    passage:'tentatively willing to lend money to you, up to a certain loan amount'
  },
  walk:{
    text:'Before signing, walk through the home. Check that agreed repairs are complete and that items the seller promised to leave are there.',
    label:'Source · Consumer Financial Protection Bureau',guide:14,url:cfpb+'close/close-the-deal/',
    passage:'anything the seller agreed to leave in the house is in place'
  },
  disclosure:{
    text:'For most mortgages, the buyer must receive the Closing Disclosure at least three business days before closing. If it has not arrived, the buyer should ask the lender right away.',
    label:'Source · Consumer Financial Protection Bureau',guide:14,url:'https://consumerfinance.gov/ask-cfpb/what-should-i-do-if-i-do-not-get-a-closing-disclosure-three-days-before-my-mortgage-closing-en-1911',
    passage:'you must receive at least three business days before your closing'
  },
  advertising:{
    text:'In Georgia, yes. Salespeople advertise under their broker’s direct supervision and in the firm’s name, and social media counts as advertising. Get approval before you post.',
    label:'Georgia rule 520-1-.09 · via Cornell LII',guide:1,url:'https://www.law.cornell.edu/regulations/georgia/Ga-Comp-R-Regs-R-520-1-.09',
    passage:'under the direct supervision of their broker and in the name of their firm'
  },
  attorney:{
    text:'In Georgia, a licensed attorney conducts and is responsible for the closing. Send settlement and legal questions to the closing attorney.',
    label:'Supreme Court of Georgia · Advisory Opinion 13-1',guide:14,url:'https://law.justia.com/cases/georgia/supreme-court/2014/s14u0705-0.html',
    passage:'may not ethically conduct a witness only closing'
  },
  fee:{
    text:'Buyer-agent compensation is negotiable. Use the fee agreed with the client in the written buyer agreement.',
    label:'Source · National Association of REALTORS®',guide:7,url:nar+'consumer-guide-to-written-buyer-agreements',
    passage:'Compensation between you and your real estate professional is negotiable and not set by law'
  }
};
