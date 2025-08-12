import {
  BlogDetailInfo, DisclosureAssociatedLinkInfo, DisclosureCompanyInfo,
  EventDisclosureDetailInfo,
  EventIntelligenceDetailInfo, EventIntelligenceItemInfo, FileInfo, JsonNode,
  NoticeDetailInfo, ProfileInfo,
  ResearchDetailInfo, SourceInfo, YoutubeDetailInfo
} from '~/api/repository'
import { EVENT_PROGRESS } from '~/constants/event-progress.constant'
import { IMAGE } from '~/constants/image.constants'
import { contentType } from '~/types/content.type'
import { formatAbbrDate, formatDotDate, getDaysDiff } from '~/utils/date'
import { capitalizeFirstLetterWithDelimiter } from '~/utils/string'

export class ProfileModel {
  private readonly _profileId: string
  private readonly _name: string
  private readonly _profileImage: string
  private readonly _organization: string
  private readonly _job: string

  constructor(res: ProfileInfo) {
    this._profileId = res.PFID
    this._name = res.NM
    this._profileImage = res.PFIMG
    this._organization = res.ORG
    this._job = res.JOB
  }

  get profileId(): string {
    return this._profileId
  }

  get name(): string {
    return this._name
  }

  get profileImage(): string {
    return this._profileImage
  }

  get organization(): string {
    return this._organization
  }

  get job(): string {
    return this._job
  }
}

export class LinkModel {
  private readonly _name?: string
  private readonly _url?: string

  constructor(name?: string, url?: string) {
    this._name = name
    this._url = url
  }

  get name() {
    return this._name || ''
  }

  get url() {
    return this._url
  }
}

class CompanyInfoModel {
  private readonly _companyName: string
  private readonly _websiteUrl: string

  constructor(res: DisclosureCompanyInfo) {
    this._companyName = res.OCPNM
    this._websiteUrl = res.WSURL
  }

  get companyName(): string {
    return this._companyName
  }

  get websiteUrl(): string {
    return this._websiteUrl
  }
}

class EventIntelligenceItemModel {
  private readonly _timestamp: string
  private readonly _content: string
  private readonly _sourceList: Array<SourceInfo>
  private readonly _fileList: Array<string>
  private readonly _contentType: contentType

  constructor(res: EventIntelligenceItemInfo) {
    this._timestamp = res.STTS
    this._content = res.CT
    this._sourceList = res.SCINFO
    this._fileList = res.FLIST
    this._contentType = contentType.EVENT
  }

  get timestamp() {
    return formatAbbrDate(this._timestamp)
  }

  get content() {
    return this._content
  }

  get sourceList() {
    return this._sourceList.map(source => {
      const type = source.TP === 'Etc' ? 'WebLink' : source.TP
      return new LinkModel(type, source.URL)
    })
  }

  get fileList() {
    return this._fileList.map(file => new LinkModel(file))
  }

  get contentType() {
    return this._contentType
  }
}

class BaseDetailModel {
  protected readonly _title: string
  protected readonly _content: string
  protected readonly _timestamp: string
  protected readonly _contentType: contentType

  constructor(title: string, content: string, timestamp: string, contentType: contentType) {
    this._title = title
    this._content = content
    this._timestamp = timestamp
    this._contentType = contentType
  }

  get title(): string {
    return this._title
  }
}

export class NoticeDetailModel extends BaseDetailModel {
  private readonly _thumbnail: string

  constructor(res: NoticeDetailInfo) {
    super(res.TI, res.CT, res.TS, contentType.NOTICE)
    this._thumbnail = res.TB
  }

  get content(): string {
    return this._content
  }

  get timestamp(): string {
    return convertDateToAge(this._timestamp)
  }

  get thumbnail(): string {
    return this._thumbnail
  }

  get contentType(): contentType {
    return this._contentType
  }
}

export class BlogDetailModel extends BaseDetailModel {
  private readonly _contentId: string
  private readonly _thumbnail: string
  private readonly _sourceLink: string

  constructor(res: BlogDetailInfo) {
    super(res.TI, res.CT, res.PDT, contentType.BLOG)
    this._contentId = res.BID
    this._thumbnail = res.TB
    this._sourceLink = res.SRLK
  }

  get contentId(): string {
    return this._contentId
  }

  get content(): string {
    return this._content
  }

  get timestamp(): string {
    return formatAbbrDate(this._timestamp)
  }

  get thumbnail(): string {
    return this._thumbnail
  }

  get sourceLink(): string {
    return this._sourceLink
  }

  get contentType(): contentType {
    return this._contentType
  }
}

export class YoutubeDetailModel extends BaseDetailModel {
  readonly videoId: string
  readonly url: string

  constructor(res: YoutubeDetailInfo) {
    super(res.TI, '', res.TS, contentType.YOUTUBE)
    this.videoId = res.VID
    this.url = res.URL
  }

  get timestamp() {
    return formatAbbrDate(this._timestamp)
  }

  get thumbnail(): string {
    return YoutubeDetailModel.getYoutubeThumbnailUrl(this.videoId)
  }

  get contentType(): contentType {
    return this._contentType
  }

  static getYoutubeThumbnailUrl(id: string) {
    return `https://img.youtube.com/vi/${id}/sddefault.jpg`
  }
}

export class ResearchDetailModel extends BaseDetailModel {
  private readonly _contentId: string
  private readonly _thumbnail: string
  private readonly _category: string
  private readonly _subCategory: string
  private readonly _profileList: Array<ProfileInfo>

  constructor(res: ResearchDetailInfo) {
    super(res.TI, res.CT, res.PUDT, contentType.RESEARCH)
    this._contentId = res.CTID
    this._thumbnail = res.TB
    this._category = res.CATG
    this._subCategory = res.SCATG
    this._profileList = res.PFLIST
  }

  get contentId() {
    return this._contentId
  }

  get content() {
    return this._content
  }

  get timestamp() {
    return formatAbbrDate(this._timestamp)
  }

  get thumbnail() {
    return this._thumbnail
  }

  get category() {
    return this._category
  }

  get subCategory() {
    return this._subCategory
  }

  get profileList() {
    return this._profileList.map(profile => new ProfileModel(profile))
  }

  get contentType(): contentType {
    return this._contentType
  }
}

export class EventIntelligenceDetailModel {
  private readonly _contentId: string
  private readonly _title: string
  private readonly _category: string
  private readonly _subCategory: string
  private readonly _intelligenceList: Array<EventIntelligenceItemInfo>
  private readonly _progress: string
  private readonly _timestamp: string
  private readonly _updatedTimestamp: string
  private readonly _contentType: contentType
  readonly thumbnail = IMAGE.thumbnail[contentType.EVENT]

  constructor(res: EventIntelligenceDetailInfo) {
    this._contentId = res.ID
    this._title = res.TI
    this._category = res.CATG
    this._subCategory = res.SCATG
    this._intelligenceList = res.INLIST
    this._progress = res.PG
    this._timestamp = res.INTS
    this._updatedTimestamp = res.UPTS
    this._contentType = contentType.EVENT
  }

  get contentId(): string {
    return this._contentId
  }

  get title(): string {
    return this._title
  }

  get category(): string {
    return this._category
  }

  get subCategory(): string {
    return this._subCategory
  }

  get intelligenceList(): Array<EventIntelligenceItemModel> {
    return this._intelligenceList.map(item => new EventIntelligenceItemModel(item))
  }

  get progress(): string {
    return EVENT_PROGRESS[this._progress]
  }

  get timestamp(): string {
    return convertDateToAge(this._timestamp)
  }

  get updatedTimestamp(): string {
    return formatDotDate(this._updatedTimestamp, true)
  }

  get daysDiff() {
    const today = new Date()
    const diff = getDaysDiff(today, this._timestamp)

    if (!diff) {
      return 'D-day'
    }
    if (diff > 0) {
      return `D+${Math.abs(diff)}`
    }
    if (diff < 0) {
      return `D-${Math.abs(diff)}`
    }
  }

  get contentType(): contentType {
    return this._contentType
  }
}

export class EventDisclosureDetailModel {
  private readonly _contentId: string
  private readonly _title: string
  private readonly _timestamp: string
  private readonly _content: JsonNode
  private readonly _associatedLinkList: Array<DisclosureAssociatedLinkInfo>
  private readonly _fileList: Array<FileInfo>
  private readonly _companyInfo: DisclosureCompanyInfo
  private readonly _type: string
  private readonly _version: string
  private readonly _contentType: contentType
  readonly thumbnail = IMAGE.thumbnail[contentType.EVENT]

  constructor(res: EventDisclosureDetailInfo) {
    this._contentId = res.ID
    this._title = res.TI
    this._timestamp = res.PUBTS
    this._content = res.CT
    this._associatedLinkList = res.DALKLIST
    this._fileList = res.FLIST
    this._companyInfo = res.CPINFO
    this._type = res.TP
    this._version = res.VER
    this._contentType = contentType.EVENT
  }

  get contentId() {
    return this._contentId
  }

  get title() {
    return this._title
  }

  get timestamp() {
    return convertDateToAge(this._timestamp)
  }

  get content() {
    return this._content
  }

  get associatedLinkList() {
    return this._associatedLinkList.map(link => new LinkModel(link.TI, link.URL))
  }

  get fileList() {
    return this._fileList.map(file => new LinkModel(file.NM, file.URL))
  }

  get companyInfo() {
    return new CompanyInfoModel(this._companyInfo)
  }

  get type() {
    return this._type
  }

  get version() {
    return this._version
  }

  get componentName() {
    if (!this._type) {
      return ''
    }
    const version = this._version !== '2' ? '' : this._version
    return capitalizeFirstLetterWithDelimiter(this._type, '_', '') + version
  }

  get category() {
    return capitalizeFirstLetterWithDelimiter(this._type, '_')
  }

  get contentType() {
    return this._contentType
  }
}