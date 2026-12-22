import { validateStrategyInterface } from './validateSender.strategy.interface.js'
import { isValidToken } from '../helpers/validEmail.js'
import { BadRequestException } from '@nestjs/common'

export  class ValidateSenderPushStrategy implements  validateStrategyInterface{ 
    validate(payload: string): boolean {
        if(isValidToken(payload)){
            return true
        }
        throw new BadRequestException(`token is not valid`)
    }
}