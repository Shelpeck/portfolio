import colors from "@/consts/colors"
import * as React from "react"
import { SVGProps } from "react"
const KotlinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height={24} width={24} fill={colors.secondary} {...props}>
    <title>{"Kotlin"}</title>
    <path d="M24 24H0V0h24L12 12Z" />
  </svg>
)
export default KotlinIcon
