import { ConflictException, ForbiddenException, NotFoundException} from "../../common/exception"
import { Compare, Hash } from "../../common/security/hash.security"
import { UserRepo } from "../../DB/repositories/user.repo"
import { RedisInstance } from "../../DB/redis.connection"
import { SALT } from "../../config/config.service.js"
import { LogRepo } from "../../DB/repositories/log.repo.js"
import { logEnumStatus } from "../../common/interface/logs.interface.js"

class AuthService{
    private readonly userRepo=new UserRepo();
    private readonly cacheService=RedisInstance;
    private readonly logRepo=new LogRepo();

    constructor(){}

    async createLog({email,status}:{email:string,status:logEnumStatus}){
        await this.logRepo.create({
            data:{
                email,
                logDate:new Date(),
                status
            }
        })
    }

    async limitLogin(email:string){
        const blockttl=await this.cacheService.ttl(`User::${email}::login::block`)
        if(blockttl>0){
            await this.createLog({email,status:logEnumStatus.failed})
            throw new ForbiddenException(`this account blocked for ${Math.ceil(blockttl/(60*60))}h`)
        }

        const currTrails=await this.cacheService.incr(`User::${email}::login::trails`)
        if (currTrails === 1) {
            await this.cacheService.expire({
                key: `User::${email}::login::trails`,
                ttl: 10*60
            });
        }

        if(currTrails==3){
            await this.cacheService.setValue({
                key:`User::${email}::login::block`,
                value:email,
                ttl:24 * 60 * 60
            })
        }
    }

    async signup( inputs:{fullName:string,password:string,email:string})  {
        const normalizedEmail = inputs.email.toLowerCase().trim();
        const existEmail = await this.userRepo.findOne({ email: normalizedEmail });
        if (existEmail) {
            throw new ConflictException("email already exist go to login");
        }
        const { fullName, password } = inputs;
        const user = await this.userRepo.create({
            data: {
                fullName,
                email: normalizedEmail,
                password: await Hash(password,SALT),
            }
        });
        return user;
    }

    async login(
        inputs: { email: string; password: string}
    ) {
        inputs.email=inputs.email.toLowerCase().trim();
        await this.limitLogin(inputs.email as string)
        const user = await this.userRepo.findOne({ email: inputs.email })
        if (!user) {
            await this.createLog({email:inputs.email,status:logEnumStatus.failed})
            throw new NotFoundException("email or password not valid");
        }

        const matchPass = await Compare(inputs.password, user.password);
        if (!matchPass) {
            await this.createLog({email:inputs.email,status:logEnumStatus.failed})
            throw new NotFoundException("email or password not valid");
        }
        await this.createLog({email:inputs.email,status:logEnumStatus.success})
        await this.cacheService.deleteKey(`User::${inputs.email}::login::trails`)
    }
}

export default new AuthService();
