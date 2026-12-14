import {
  Box,
  Container,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react'
import React from 'react'

import { Heading } from '@/components/mdx'
import { Features as data } from '@/data/features'
import { LuCheck } from 'react-icons/lu'

export const Features = () => {
  const features = React.useMemo(() => data, [])
  return (
    <Box id={'features'} as='section'>
      <Container maxW='container.lg' centerContent>
        <Heading as='h1' size='2xl' mt={4} mb={2}>
          Key Features & Capabilities
        </Heading>
        <Text fontSize={'lg'}>
          Parcels can be used to track passive and active particulates such as
          water, plankton, plastic, icebergs, and fish using data from flow
          datasets.
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={8} my={8}>
          {features.map((feature, index) => (
            <HStack key={index} align={'top'} my={2}>
              <Box color={'green.400'}>
                <Icon>
                  <LuCheck />
                </Icon>
              </Box>
              <VStack align={'start'}>
                <Text fontWeight={600}>{feature.title}</Text>
                <Text>{feature.text}</Text>
              </VStack>
            </HStack>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}
