import { Box, Button, Container, Heading, Stack, Text } from '@chakra-ui/react'

import { LuExternalLink } from 'react-icons/lu'

import { Image } from '@/components/mdx'

export const HeroBanner = () => {
  return (
    <Box as='section'>
      <Container maxW='container.lg' py={24} centerContent>
        <Stack
          align={'center'}
          gap={{ base: 8, md: 10 }}
          justify={'center'}
          direction={{ base: 'column', md: 'row' }}
        >
          <Stack flex={1} gap={{ base: 5, md: 10 }}>
            <Heading
              lineHeight={1.1}
              fontWeight={600}
              fontSize={{ base: '3xl', sm: '4xl', lg: '6xl' }}
            >
              <Text
                as={'span'}
                position={'relative'}
                _after={{
                  content: "''",
                  width: 'full',
                  height: '30%',
                  position: 'absolute',
                  bottom: 1,
                  left: 0,
                  zIndex: -1,
                }}
              >
                Parcels
              </Text>
              <br />
              <Text as={'span'} color={'blue.400'}>
                A highly customisable Lagrangian simulation framework
              </Text>
            </Heading>
            <Text fontSize={'lg'}>
              <strong>Parcels</strong> provides a set of Python classes and
              methods to create customisable particle tracking simulations using
              gridded output from (ocean) circulation models.
            </Text>
          </Stack>
          <Stack flex={1} gap={{ base: 10, md: 20 }}>
            <Image
              src={'/homepage-animation_SH.gif'}
              alt='Animation of virtual particles in the global oceans'
              objectFit='contain'
            ></Image>

            <Stack
              gap={{ base: 4, sm: 6 }}
              justify={'center'}
              direction={{ base: 'column', sm: 'row' }}
            >
              <Button variant={'outline'} colorPalette={'blue'} asChild>
                <a
                  href='https://docs.parcels-code.org/en/latest/user_guide/gettingstarted_quickstart.html'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Get Started <LuExternalLink />
                </a>
              </Button>
              <Button variant={'outline'} colorPalette={'blue'} asChild>
                <a
                  href='https://docs.parcels-code.org'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  Documentation <LuExternalLink />
                </a>
              </Button>
              <Button variant={'outline'} colorPalette={'blue'} asChild>
                <a
                  href='https://github.com/OceanParcels/parcels'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  GitHub <LuExternalLink />
                </a>
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
