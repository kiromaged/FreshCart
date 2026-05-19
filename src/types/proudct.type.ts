export interface productType{
    id:string,
    images:string[],
    title:string,
    slug:string,
     description:string,
     price:number,
     priceAfterDiscount?:number,
     imageCover:string,
     ratingsAverage:number,
     category:categoryType,
     brand?:brandType
          
  }

  export interface categoryType{

    _id:string,
    name:string,
    slug:string,
    image:string

  }

  export interface brandType{
      _id:string,
    name:string,
    slug:string,
    image:string
  }
