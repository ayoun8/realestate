// Each short answer was reviewed against the cited passage. The verifier must
// find the passage on the publisher's live page before releasing the answer.
const nar = 'https://www.nar.realtor/the-facts/';
const cfpb = 'https://www.consumerfinance.gov/owning-a-home/';
export const claims = {
  first: {
    text: 'Start with someone you already know. Tell them you’re helping buyers and sellers, and ask whether they have a real estate question.',
    label:'Agent suggestion · BiggerPockets', guide:0,
    url:'https://www.biggerpockets.com/forums/21/topics/522356-how-do-i-market-myself-as-a-new-agent',
    passage:'Tell everyone in your sphere of influence that you are now a real estate professional'
  },
  host: {
    text:'Ask a listing agent in your office if you can help host their next open house.',
    label:'Agent suggestion · BiggerPockets', guide:4,
    url:'https://www.biggerpockets.com/forums/21/topics/1100063-how-to-network-as-new-agent',
    passage:'offer to run their open houses'
  },
  follow: {
    text:'If the visitor agreed to hear from you, send a brief thank-you and answer the question they asked.',
    label:'Agent suggestion · Reddit', guide:5,
    url:'https://www.reddit.com/r/realtors/comments/1rfgng0/for_agents_converting_from_open_houses/',
    passage:'She sends a thank you message before leaving the house that day'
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
  fee:{
    text:'Buyer-agent compensation is negotiable. Use the fee agreed with the client in the written buyer agreement.',
    label:'Source · National Association of REALTORS®',guide:7,url:nar+'consumer-guide-to-written-buyer-agreements',
    passage:'Compensation between you and your real estate professional is negotiable and not set by law'
  }
};
