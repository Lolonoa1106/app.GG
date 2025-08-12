export class EcosystemCategoryModel {
  private readonly _value?: string
  private readonly _label?: string
  private readonly _count?: number

  constructor (label?: string, value?: string, count?: number) {
    this._value = value
    this._label = label
    this._count = count
  }

  get value () {
    return this._value
  }

  get label () {
    return this._label
  }

  get count () {
    return this._count
  }
}