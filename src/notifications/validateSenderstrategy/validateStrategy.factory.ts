import { BadRequestException, Injectable } from "@nestjs/common";
import { NotificationsEnum } from "../enums/notifications.enum.js";
import { validateStrategyInterface } from "./validateSender.strategy.interface.js";
import { validateSenderEmailStrategy } from './validateSenderEmail.strategy.js'
import {validateSenderSmsStrategy} from './validateSenderSms.strategy.js'
import { ValidateSenderPushStrategy } from "./validateSenderPush.strategy.js";

@Injectable()
export class ValidateStrategyFactory {
    private readonly validateStrategies = new Map<NotificationsEnum, validateStrategyInterface>([
        [NotificationsEnum.Email, new validateSenderEmailStrategy],
        [NotificationsEnum.Sms, new validateSenderSmsStrategy],
        [NotificationsEnum.Push, new ValidateSenderPushStrategy]
    ])

    validate(chanel: string) {
        const normalizachanel = chanel.trim().toUpperCase();
        if(Object.values(NotificationsEnum).includes(normalizachanel as NotificationsEnum)){
          const validationStrategy =  this.validateStrategies.get(normalizachanel as  NotificationsEnum);

          if(!validationStrategy){
            throw new BadRequestException(`${chanel} is no valid`)
          }
          return validationStrategy;
        }
        
        throw new BadRequestException(`${chanel} is not a valid chanel`)
    }
}