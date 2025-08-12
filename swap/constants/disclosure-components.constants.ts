import MajorUseCase from '~/components/@pages/content/disclosure/business/MajorUseCase.vue'
import MilestoneAchievement from '~/components/@pages/content/disclosure/business/MilestoneAchievement.vue'
import NewTokenSupport from '~/components/@pages/content/disclosure/business/NewTokenSupport.vue'
import Roadmap from '~/components/@pages/content/disclosure/business/Roadmap.vue'
import RoadmapUpdate from '~/components/@pages/content/disclosure/business/RoadmapUpdate.vue'
import StrategicPartnership from '~/components/@pages/content/disclosure/business/StrategicPartnership.vue'
import BusinessTermination from '~/components/@pages/content/disclosure/corporate/BusinessTermination.vue'
import CompanyAcquisition from '~/components/@pages/content/disclosure/corporate/CompanyAcquisition.vue'
import CompanySplitOff from '~/components/@pages/content/disclosure/corporate/CompanySplitOff.vue'
import IntellectualProperty from '~/components/@pages/content/disclosure/corporate/IntellectualProperty.vue'
import LegalConcerns from '~/components/@pages/content/disclosure/corporate/LegalConcerns.vue'
import NewIssuance from '~/components/@pages/content/disclosure/corporate/NewIssuance.vue'
import Delisting from '~/components/@pages/content/disclosure/exchanges/Delisting.vue'
import WarningIssued from '~/components/@pages/content/disclosure/exchanges/WarningIssued.vue'
import DividendPayout from '~/components/@pages/content/disclosure/financials/DividendPayout.vue'
import FundraisingEquity from '~/components/@pages/content/disclosure/financials/FundraisingEquity.vue'
import FundraisingToken from '~/components/@pages/content/disclosure/financials/FundraisingToken.vue'
import IrReport from '~/components/@pages/content/disclosure/financials/IRReport.vue'
import OtherSalesRevenue from '~/components/@pages/content/disclosure/financials/OtherSalesRevenue.vue'
import EquityOwnership from '~/components/@pages/content/disclosure/governance/EquityOwnership.vue'
import LeadershipChange from '~/components/@pages/content/disclosure/governance/LeadershipChange.vue'
import NewDecision from '~/components/@pages/content/disclosure/governance/NewDecision.vue'
import NewProposal from '~/components/@pages/content/disclosure/governance/NewProposal.vue'
import TeamTokenTransfer
  from '~/components/@pages/content/disclosure/governance/TeamTokenTransfer/TeamTokenTransferVersion1.vue'
import TeamTokenTransfer2
  from '~/components/@pages/content/disclosure/governance/TeamTokenTransfer/TeamTokenTransferVersion2.vue'
import TeamWalletLabeling from '~/components/@pages/content/disclosure/governance/TeamWalletLabeling.vue'
import TokenOwnership from '~/components/@pages/content/disclosure/governance/TokenOwnership.vue'
import Confirmation from '~/components/@pages/content/disclosure/miscellaneous/Confirmation.vue'
import CredibilityRating from '~/components/@pages/content/disclosure/miscellaneous/CredibilityRating.vue'
import Custom from '~/components/@pages/content/disclosure/miscellaneous/Custom.vue'
import IrActivity from '~/components/@pages/content/disclosure/miscellaneous/IRActivity.vue'
import Request from '~/components/@pages/content/disclosure/miscellaneous/Request.vue'
import TechnicalIndicator from '~/components/@pages/content/disclosure/miscellaneous/TechnicalIndicator.vue'
import NetworkFork from '~/components/@pages/content/disclosure/network/NetworkFork.vue'
import ServiceResumed from '~/components/@pages/content/disclosure/network/ServiceResumed.vue'
import ServiceSuspended from '~/components/@pages/content/disclosure/network/ServiceSuspended.vue'
import Amendment from '~/components/@pages/content/disclosure/support/Amendment.vue'
import Response from '~/components/@pages/content/disclosure/support/Response.vue'
import TokenAllocation from '~/components/@pages/content/disclosure/tokens/TokenAllocation/TokenAllocationVersion1.vue'
import TokenAllocation2 from '~/components/@pages/content/disclosure/tokens/TokenAllocation/TokenAllocationVersion2.vue'
import TokenBurn from '~/components/@pages/content/disclosure/tokens/TokenBurn/TokenBurnVersion1.vue'
import TokenBurn2 from '~/components/@pages/content/disclosure/tokens/TokenBurn/TokenBurnVersion2.vue'
import TokenBuyback from '~/components/@pages/content/disclosure/tokens/TokenBuyback.vue'
import TokenLockup from '~/components/@pages/content/disclosure/tokens/TokenLockup/TokenLockupVersion1.vue'
import TokenLockup2 from '~/components/@pages/content/disclosure/tokens/TokenLockup/TokenLockupVersion2.vue'
import TokenMint from '~/components/@pages/content/disclosure/tokens/TokenMint/TokenMintVersion1.vue'
import TokenMint2 from '~/components/@pages/content/disclosure/tokens/TokenMint/TokenMintVersion2.vue'
import TokenRebranding from '~/components/@pages/content/disclosure/tokens/TokenRebranding.vue'
import TokenRelease from '~/components/@pages/content/disclosure/tokens/TokenRelease/TokenReleaseVersion1.vue'
import TokenRelease2 from '~/components/@pages/content/disclosure/tokens/TokenRelease/TokenReleaseVersion2.vue'
import TokenSwap from '~/components/@pages/content/disclosure/tokens/TokenSwap/TokenSwapVersion1.vue'
import TokenSwap2 from '~/components/@pages/content/disclosure/tokens/TokenSwap/TokenSwapVersion2.vue'

export const DISCLOSURE_COMPONENTS = {
  // support
  Amendment,
  Response,
  // business
  Roadmap,
  RoadmapUpdate,
  MilestoneAchievement,
  StrategicPartnership,
  MajorUseCase,
  NewTokenSupport,
  // exchanges
  Delisting,
  WarningIssued,
  // tokens
  TokenBurn,
  TokenBuyback,
  TokenMint,
  TokenSwap,
  TokenLockup,
  TokenRelease,
  TokenAllocation,
  TokenRebranding,
  // network
  NetworkFork,
  ServiceSuspended,
  ServiceResumed,
  // corporate
  CompanyAcquisition,
  CompanySplitOff,
  IntellectualProperty,
  LegalConcerns,
  NewIssuance,
  BusinessTermination,
  // financials
  DividendPayout,
  OtherSalesRevenue,
  IrReport,
  FundraisingToken,
  FundraisingEquity,
  // governance
  NewProposal,
  NewDecision,
  LeadershipChange,
  TeamWalletLabeling,
  TeamTokenTransfer,
  TokenOwnership,
  EquityOwnership,
  // miscellaneous
  IrActivity,
  Confirmation,
  Custom,
  Request,
  TechnicalIndicator,
  CredibilityRating,

  // version 2
  TokenBurn2,
  TokenMint2,
  TokenSwap2,
  TokenLockup2,
  TokenRelease2,
  TokenAllocation2,
  TeamTokenTransfer2,
}
