import { Box, Container, Text, Link } from '@chakra-ui/react'
import { Tooltip } from '@/components/ui/tooltip'
import { ColorModeImage } from '@/components/ColorModeImage'
import React from 'react'
import { Models as data } from '@/data/models'

import { Heading } from '@/components/mdx'

export const Models = () => {
  const models = React.useMemo(() => data, [])
  const columns = { base: 2, md: 4, lg: 4 }
  const gapPx = 24 // gap={6} in the Chakra spacing scale
  const flexBasis = (n) => `0 0 calc(100% / ${n} - ${((n - 1) * gapPx) / n}px)`

  const getBorderRight = (index) => {
    if (index === models.length - 1) return 'none'
    const border = '1px solid #ccc'
    return {
      base: (index + 1) % columns.base === 0 ? 'none' : border,
      md: (index + 1) % columns.md === 0 ? 'none' : border,
      lg: (index + 1) % columns.lg === 0 ? 'none' : border,
    }
  }

  return (
    <Box id={'models'} as='section'>
      <Container maxW='container.lg' centerContent>
        <Heading as='h1' size='2xl' mt={4} mb={2}>
          Supported circulation models
        </Heading>

        <Box my={8}>
          <Text fontSize={'lg'}>
            Parcels can be used with data from the following (ocean) circulation
            models.
          </Text>

          <Box
            display='flex'
            flexWrap='wrap'
            justifyContent='center'
            gap={6}
            my={4}
          >
            {models.map((model, index) => (
              <Tooltip key={index} content={model.name}>
                <Box
                  display='flex'
                  alignItems='center'
                  justifyContent='center'
                  flex={{
                    base: flexBasis(columns.base),
                    md: flexBasis(columns.md),
                    lg: flexBasis(columns.lg),
                  }}
                  pr={2}
                >
                  <Link href={model.url}>
                    <ColorModeImage
                      lightSrc={model.logo_light}
                      darkSrc={model.logo_dark}
                      maxH={20}
                      maxW='full'
                      alt={model.name}
                    />
                  </Link>
                </Box>
              </Tooltip>
            ))}
          </Box>
          <Text fontSize={'lg'}>
            Check out the tutorials at{' '}
            <Link
              href='https://docs.parcels-code.org/en/latest/user_guide/index.html#converting-model-data-to-fieldsets'
              variant='text'
            >
              Converting model data to FieldSets
            </Link>{' '}
            for more details, or{' '}
            <Link
              href='https://docs.parcels-code.org/en/latest/user_guide/convert_writing_functions.html'
              variant='text'
            >
              create your own converter function
            </Link>{' '}
            to run Parcels with any other model data.
          </Text>
        </Box>
      </Container>
    </Box>
  )
}
