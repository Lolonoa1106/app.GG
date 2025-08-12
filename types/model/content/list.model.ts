import { ContentListInfo, EventContentListInfo } from '~/api/repository'
import {
  ContentSummaryDetailModel,
  EventSummaryDetailModel
} from '~/types/model/content/summary.model'

export class ContentListModel {
  private readonly _totalCount: number
  private readonly _contentSummaryList: Array<ContentSummaryDetailModel> | Array<EventSummaryDetailModel> = []

  constructor(res: ContentListInfo | EventContentListInfo) {
    this._totalCount = parseInt(res.TCNT)
    if (this.isEventListInfo(res)) {
      this._contentSummaryList = res.ECTLIST.map(content => new EventSummaryDetailModel(content))
    } else {
      this._contentSummaryList = res.CTSMLIST.map(content => new ContentSummaryDetailModel(content))
    }
  }

  isEventListInfo(res: ContentListInfo | EventContentListInfo): res is EventContentListInfo {
    return 'ECTLIST' in res
  }

  get totalCount() {
    return this._totalCount
  }

  get contentSummaryList() {
    return this._contentSummaryList
  }
}
