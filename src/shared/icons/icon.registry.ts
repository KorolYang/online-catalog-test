import { ArrowDownIcon } from "./components/ArrowDownIcon";
import { ArrowRightIcon } from "./components/ArrowRightIcon";
import { BoxIcon } from "./components/BoxIcon";
import { CartIcon } from "./components/CartIcon";
import { FacebookIcon } from "./components/FacebookIcon";
import { HeartIcon } from "./components/HeartIcon";
import { InstagramIcon } from "./components/InstagramIcon";
import { OKIcon } from "./components/OKIcon";
import { PhoneIcon } from "./components/PhoneIcon";
import { SearchIcon } from "./components/SearchIcon";
import { ShareIcon } from "./components/ShareIcon";
import { StarIcon } from "./components/StarIcon";
import { VKIcon } from "./components/VKIcon";
import { InfoIcon } from "./components/InfoIcon";
import { SmileIcon } from "./components/SmileIcon";
import { BellOffIcon } from "./components/BellOffIcon";
import { UserIcon } from "./components/UserIcom";
import { BurgerIcon } from "./components/BurgerIcon";
import { ArrowLeftIcon } from "./components/ArrowLeftIcon";

export const iconRegistry = {
  heart: HeartIcon,
  box: BoxIcon,
  cart: CartIcon,
  arrowDown: ArrowDownIcon,
  arrowRight: ArrowRightIcon,
  arrowLeft: ArrowLeftIcon,
  search: SearchIcon,
  star: StarIcon,
  instagram: InstagramIcon,
  ok: OKIcon,
  vk: VKIcon,
  facebook: FacebookIcon,
  phone: PhoneIcon,
  share: ShareIcon,
  info: InfoIcon,
  smile: SmileIcon,
  bellOff: BellOffIcon,
  user: UserIcon,
  burger: BurgerIcon,
} as const;

export type IconName = keyof typeof iconRegistry;
