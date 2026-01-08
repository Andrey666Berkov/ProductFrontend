/////////PRODUCT/////////////////////////PRODUCT/////////////////////////

export type Product = {
  id: string;
  title: string;
  price: number;
  description: string;
  avatar: FileImage;
  avatarUrl: string;
  urlImages: FileImage[] | null;
  video:FileImage | null
};

export interface FileImage  {
  fileId:string
  key: string;
  bucketName: string;
  };

export type FormProduct = {
  title: string;
  price: number;
  description: string ;
  avatar: FileList;
  urlImages: FileList | null;
  video:FileList | null
};

export type PageOffSet = {
  offset: number;
  limit: number;
};
export type ResultMy<T> = {
  result: T;
  StatusCode:  string;
  ContentType: string;
};

export type Envelope<T> = {
  result: T;
  error: null | string;
  timeGenerated: string;
};
export interface ProductState  {
  products: Product[];
  avatarUrls: {[key:string]:{url:string|null}}
  error: null | string;
  loader: null | string;
  count: number;
  addProduct: string;
  product: Product | null;
};
/////////Test/////////////////////////Test/////////////////////////
// TEST
export type AddProductTest = {
  avatarFile: File;
  images: [];
};


export type Test22 = {
  avatarFile: FileList;
  images: FileList;
};

/////////Order/////////////////////////Order/////////////////////////

export type OrderType = {
  id: string | null;
  userId: string;
  orderItems: {
    productId: string;
    count: number;
    price: number;
  }[]  
};

export type StateOrderType = {
  orders: OrderType[];

};



/////////BASKET/////////////////////////BASKET/////////////////////////
  
export interface ProductOfBasket { 
  product: Product;  
  count: number;
  isChecked: boolean;
};

export type StateBacketType = {
  productsBucketState: ProductOfBasket[];
  emptyBacket: boolean;
  bucketPage: boolean;
  countGeneraLBacket: number;
  priceBucket:number
};

/////////USER/////////////////////////USER/////////////////////////////
export type User = {
  id: string;
  userName: string;
  normalizedUserName: string;
  email: string;
  normalizedEmail: string;
  emailConfirmed: boolean;
  passwordHash: string;
  securityStamp: string;
  concurrencyStamp: string;
  phoneNumber: string | null;
  phoneNumberConfirmed: boolean;
  twoFactorEnabled: boolean;
  lockoutEnd: string | null;
  lockoutEnabled: boolean;
  accessFailedCount: number;
};

export type UserState = {
  user: User | null;
  users: User[];
  auth: boolean;
  error: null | string;
  loader: null | string;
  jwtToken: string | null;
  refreshToken: string | null;
};

export type Authentication = {
  email: string;
  password: string;
};

export type UserJwtResponse = {
  user: User;
  refreshToken: string;
  accessToken: string;
};

export type JwtResponse = {
  refreshToken: string;
  accessToken: string;
};



/////////Multipart/////////////////////////Multipart/////////////////////////////


export const mimeTypeMap = {
        // Видео
        "avi": "video/avi",
        "mp4": "video/mp4",
        "ogv": "video/ogg", // .ogv чаще ассоциируется с ogg контейнером
        "mpeg": "video/mpeg",
        "ts": "video/mp2t", // .ts - это MPEG Transport Stream
        "webm": "video/webm",

        // Изображения (для примера, можно добавить больше)
        "jpg": "image/jpeg",
        "jpeg": "image/jpeg",
        "png": "image/png",
        "gif": "image/gif",
        "bmp": "image/bmp",
        "svg": "image/svg+xml"
    };




