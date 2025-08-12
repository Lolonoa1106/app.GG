import { ContentHomeSummaryInfo, ContentSummaryInfo, EventContentSummaryInfo } from '~/api/repository'
import { IMAGE } from '~/constants/image.constants'
import { contentType } from '~/types/content.type'
import { YoutubeDetailModel } from '~/types/model/content/detail.model'
import { convertDateToAge, formatAbbrDate } from '~/utils/date'
import { capitalizeFirstLetter } from '~/utils/string'

class SummaryDetailModel {
  private readonly _contentId: string
  protected _contentType = ''
  private readonly _title: string
  private readonly _publishedDate: string
  protected _thumbnail = ''
  protected _category = ''

  constructor(contentId: string, title: string, publishedDate: string, category: string) {
    this._contentId = contentId
    this._title = title
    this._publishedDate = publishedDate
    this._category = category
  }

  get contentId() {
    return this._contentId
  }

  get contentType() {
    return this._contentType
  }

  get title() {
    return this._title
  }

  get publishedDate() {
    return convertDateToAge(this._publishedDate)
  }

  get thumbnail() {
    return this._thumbnail
  }

  get category() {
    if (!this._category) {
      return ''
    }
    return capitalizeFirstLetterWithDelimiter(this._category, ' ')
  }
}

export class ContentSummaryDetailModel extends SummaryDetailModel {
  private readonly _summary: string
  private readonly _eventType?: string

  constructor(res: ContentSummaryInfo | ContentHomeSummaryInfo) {
    super(res.CID, res.TI, res.PDT, res.CATG)
    this._contentType = capitalizeFirstLetter(res.CTTP)
    this._eventType = res.CTTP === contentType.EVENT ? (res as ContentHomeSummaryInfo).EVTTP : undefined
    this._summary = res.SM
    this._thumbnail = res.CTTP === contentType.YOUTUBE ? YoutubeDetailModel.getYoutubeThumbnailUrl(this._summary) : (res.TB || IMAGE.thumbnail[res.CTTP as contentType])
  }

  get summary() {
    return this._summary
  }

  get eventType() {
    if (this._eventType) {
      return capitalizeFirstLetter(this._eventType)
    }
  }
}

export class EventSummaryDetailModel extends SummaryDetailModel {
  constructor(res: EventContentSummaryInfo) {
    super(res.CID, res.TI, res.PDT, res.EVTCATG)
    this._contentType = capitalizeFirstLetter(res.EVTTP)
    this._thumbnail = IMAGE.thumbnail[contentType.EVENT]
  }

  get contentType() {
    return this._contentType
  }
}