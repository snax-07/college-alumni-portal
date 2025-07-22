import {Schema , Document ,models , model} from 'mongoose'

interface userinterface {
    first_name : string,
    last_name : string,
    email : string,
    password : string,
    phone_number : number,
    profileURL : string,
    dob : Date,

    //INFO FOR PROFESSIONL DASHBOARD IN IT 
    current_company : string,
    job_title : string,
    industry : string,
    linkedinURL : string,
    workExp : number,
    location : string,

    //EDUCATOINAL INFORMATION
    college_name : string,
    department : string,
    degree :string,
    year_of_admission : number,
    year_of_passout : number,



    //PROFILE USER INFO LIKE BIO AND SOMETHING
    bio : string,
    interests : [string],
    mentoship_available : boolean
}

const userSchema : Schema<userinterface> = new Schema<userinterface>({
    first_name: {
    type: String,
    required: true,
    trim: true,
  },
  last_name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone_number: {
    type: Number,
  },
  profileURL: {
    type: String,
  },
  dob: {
    type: Date,
  },

  // Professional Info
  current_company: {
    type: String,
  },
  job_title: {
    type: String,
  },
  industry: {
    type: String,
  },
  linkedinURL: {
    type: String,
  },
  workExp: {
    type: Number,
  },
  location: {
    type: String,
  },

  // Educational Info
  college_name: {
    type: String,
  },
  department: {
    type: String,
  },
  degree: {
    type: String,
  },
  year_of_admission: {
    type: Number,
  },
  year_of_passout: {
    type: Number,
  },

  // Profile Info
  bio: {
    type: String,
  },
  interests: {
    type: [String],
    default: [],
  },
  mentoship_available: {
    type: Boolean,
    default: false,
  },
} , {timestamps : true})

const User = models.User || model('User' , userSchema);
export default User;