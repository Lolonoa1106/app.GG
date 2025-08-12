import type { ValueOf } from '~/types/value-of'

export const MINT_PHASE = {
  COUNT_DOWN: 'COUNT_DOWN',
  PRIVATE_1: 'PRIVATE_1',
  PRIVATE_2: 'PRIVATE_2',
  PUBLIC: 'PUBLIC',
}
export type MINT_PHASE = ValueOf<typeof MINT_PHASE>

export const MINT_CLIENT_TYPE = {
  COUNTDOWN: 'COUNTDOWN',
  DISCONNECTED: 'DISCONNECTED',
  CONNECTED_NO_WHITELIST: 'CONNECTED_NO_WHITELIST',
  CONNECTED_WHITELIST: 'CONNECTED_WHITELIST',
  ERROR: 'ERROR',
  PROCESSING: 'PROCESSING',
  SUCCESS: 'SUCCESS',
  DONE: 'DONE',
}

export const phaseOneAccordianContents = [
  {
    title: 'What’s One Gravity?',
    description:
      'One Gravity is the first NFT collection created for the 0G, the largest DeAI L1 ecosystem. The NFT collection is made for the community and is aligned with community-first values. The One Gravity NFT collection gives the 0G community the chance to be part of an exclusive family of believers ready to support 0G Labs in our next important chapter. The collection comprises 1,888 NFTs ready to Defy Gravity: support the largest decentralized AI L1 change the way AI is built and how we interact with AI in a Web3 world. Minting will be open to firm believers of 0G!',
  },
  {
    title: 'What’s the utility of One Gravity?',
    description: 'We don\'t intend to Defy Gravity for a short period; we are in this for the long run! One Gravity gives you access to an exclusive community where BIG things happen. The possibilities are endless when the 0G Mainnet goes live, especially for Alignment Node owners. Combine a One Gravity NFT with a Node to get exclusive perks. Dear anon, something big is coming.',
  },
  {
    title: 'How many NFTs are there?',
    description: '1,888 NFTs. 10% allocated to the 0G Foundation. One Gravity intends to be a significant part of the 0G ecosystem by using our brand to support 0G builders and the community. 40% allocated to AI Alignment Nodes. AI Alignment Nodes are true believers of 0G. With unique utility coming soon for node owners who hold the One Gravity NFT, we are providing an opportunity for some of 0G\'s earliest community to join us on the journey to defy Gravity. 50% allocated to the Public. We want everyone to get the chance to join us on the journey to defy Gravity.',
  },
  {
    title: 'What is the Private 1, Private 2, and Public sale?',
    description: 'Private 1 stands for the GTD Mint (Free, 1 mint per wallet). Private 2 stands for the FCFS WL Mint (0.1 ETH 2 mints per wallet). Private 1 and Private 2 represent whitelist distribution, consisting of AI Alignment Nodes, ecosystem partners, and community members selected via a raffle. These whitelist spots can purchase up to a maximum of 1 or 2 NFTs per wallet address. After this, the Public sale opens up to anyone. There is no constraint on the number of NFTs one can purchase in the Public sale.',
  },
]

export const PURCHASABLE_TYPE = {
  NONE: 'NONE',
  GTD: 'GTD',
  FCFS: 'FCFS',
  PUBLIC: 'PUBLIC'
}
export type PURCHASABLE_TYPE = ValueOf<typeof PURCHASABLE_TYPE>